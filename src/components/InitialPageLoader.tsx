"use client";

import { useEffect, useState } from "react";

const MAX_WAIT_MS = 10_000;
const MIN_VISIBLE_MS = 350;
const FADE_OUT_MS = 450;

export default function InitialPageLoader() {
  const [dismissing, setDismissing] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let didDismiss = false;
    let fallbackTimer: number | undefined;
    let dismissTimer: number | undefined;
    let removeTimer: number | undefined;

    const startedAt = Date.now();

    const waitForWindowLoad = () =>
      new Promise<void>((resolve) => {
        if (document.readyState === "complete") {
          resolve();
          return;
        }
        window.addEventListener("load", () => resolve(), { once: true });
      });

    const waitForVisibleImages = async () => {
      const images = Array.from(document.images).filter(
        (image) => image.loading !== "lazy"
      );
      await Promise.all(
        images.map(async (image) => {
          if (!image.complete) {
            await new Promise<void>((resolve) => {
              image.addEventListener("load", () => resolve(), { once: true });
              image.addEventListener("error", () => resolve(), { once: true });
            });
          }
          await image.decode?.().catch(() => undefined);
        })
      );
    };

    const dismiss = () => {
      if (cancelled || didDismiss) return;
      didDismiss = true;
      setDismissing(true);
      removeTimer = window.setTimeout(() => setMounted(false), FADE_OUT_MS);
    };

    const loadPage = async () => {
      await waitForWindowLoad();
      await Promise.all([
        document.fonts?.ready.catch(() => undefined),
        waitForVisibleImages(),
      ]);
      const remainingVisibleTime = Math.max(
        0,
        MIN_VISIBLE_MS - (Date.now() - startedAt)
      );
      dismissTimer = window.setTimeout(dismiss, remainingVisibleTime);
    };

    fallbackTimer = window.setTimeout(dismiss, MAX_WAIT_MS);
    void loadPage();

    return () => {
      cancelled = true;
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
      if (dismissTimer !== undefined) window.clearTimeout(dismissTimer);
      if (removeTimer !== undefined) window.clearTimeout(removeTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      className={`site-loader fixed inset-0 z-[10000] grid place-items-center bg-[var(--bg-primary)] ${
        dismissing ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      aria-hidden={dismissing}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="site-loader-spinner relative h-14 w-14 rounded-full border-2 border-white/10 border-t-[var(--accent)] border-r-[var(--accent-2)]" />
        <div className="text-center">
          <p className="text-sm font-semibold tracking-[0.22em] text-white">
            JUNAID TARIQ
          </p>
          <p className="mt-2 text-xs text-white/50">Loading portfolio…</p>
        </div>
      </div>
    </div>
  );
}
