"use client";

import { useEffect, useState } from "react";
import { Clock3, Minus, Plus, RotateCcw, Trash2, Trophy, Wrench } from "lucide-react";
import { GlassCard, Reveal } from "@/components/ui/MotionPrimitives";

type RecordItem = {
  id: string;
  value: number;
  createdAt: string;
  resetAt: string;
};
type HighValue = { value: number; createdAt: string };
type LegacyEvent = { value: number; createdAt: string };

const STORAGE_KEY = "portfolio-counter-history-v1";
const HISTORY_LIMIT = 60;

export default function Tools() {
  const [count, setCount] = useState(0);
  const [sessionBest, setSessionBest] = useState<HighValue | null>(null);
  const [recordHistory, setRecordHistory] = useState<RecordItem[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as {
        count?: unknown;
        highestValue?: unknown;
        highestAt?: unknown;
        sessionBest?: unknown;
        recordHistory?: unknown;
        history?: unknown;
      };
      if (typeof parsed.count === "number" && Number.isFinite(parsed.count)) setCount(parsed.count);

      const storedRecords = Array.isArray(parsed.recordHistory)
        ? parsed.recordHistory.filter((item): item is RecordItem =>
            Boolean(item) && typeof item === "object" &&
            typeof item.id === "string" && typeof item.value === "number" &&
            typeof item.createdAt === "string" && Number.isFinite(Date.parse(item.createdAt)) &&
            typeof item.resetAt === "string" && Number.isFinite(Date.parse(item.resetAt))
          ).slice(0, HISTORY_LIMIT)
        : [];
      setRecordHistory(storedRecords);

      if (Object.prototype.hasOwnProperty.call(parsed, "sessionBest")) {
        const savedSession = parsed.sessionBest as HighValue | null;
        if (savedSession && typeof savedSession.value === "number" && typeof savedSession.createdAt === "string") {
          setSessionBest(savedSession);
        } else {
          setSessionBest(null);
        }
      } else if (typeof parsed.highestValue === "number" && typeof parsed.highestAt === "string") {
        setSessionBest({ value: parsed.highestValue, createdAt: parsed.highestAt });
      } else {
        // Keep only the highest value from the older action log when migrating.
        const oldRecords = Array.isArray(parsed.recordHistory)
          ? parsed.recordHistory.filter((item): item is HighValue =>
              Boolean(item) && typeof item === "object" &&
              typeof item.value === "number" && typeof item.createdAt === "string"
            )
          : [];
        const oldEvents = Array.isArray(parsed.history)
          ? parsed.history.filter((item): item is LegacyEvent =>
              Boolean(item) && typeof item === "object" &&
              typeof item.value === "number" && typeof item.createdAt === "string"
            )
          : [];
        const previousBest = [...oldRecords, ...oldEvents].filter((item) => item.value > 0).reduce<HighValue | null>(
          (best, item) => !best || item.value > best.value ? item : best,
          null
        );
        if (previousBest) setSessionBest(previousBest);
      }
    } catch {
      try { localStorage.removeItem(STORAGE_KEY); } catch { /* Storage is unavailable. */ }
    }
  }, []);

  const persist = (nextCount: number, nextSessionBest: HighValue | null, nextHistory: RecordItem[]) => {
    setCount(nextCount);
    setSessionBest(nextSessionBest);
    setRecordHistory(nextHistory);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        count: nextCount,
        sessionBest: nextSessionBest,
        recordHistory: nextHistory,
      }));
    } catch {
      // The counter still works for this visit if browser storage is unavailable.
    }
  };

  const updateCount = (nextCount: number) => {
    const nextSessionBest = nextCount > (sessionBest?.value ?? 0)
      ? { value: nextCount, createdAt: new Date().toISOString() }
      : sessionBest;
    persist(nextCount, nextSessionBest, recordHistory);
  };

  const resetCounter = () => {
    const resetAt = new Date().toISOString();
    const savedRecord: RecordItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      value: sessionBest?.value ?? Math.max(count, 0),
      createdAt: sessionBest?.createdAt ?? resetAt,
      resetAt,
    };
    persist(0, null, [savedRecord, ...recordHistory].slice(0, HISTORY_LIMIT));
  };

  const highestValue = [...recordHistory, ...(sessionBest ? [{ ...sessionBest, id: "current-run", resetAt: "" }] : [])]
    .reduce<RecordItem | null>((best, item) => !best || item.value > best.value ? item : best, null);

  return (
    <section id="tools" aria-labelledby="tools-heading" className="relative w-full py-20 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:w-[85%] lg:px-0">
        <Reveal variant="blur-in" className="flex max-w-xl flex-col gap-4">
          <span className="glass-pill inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            <Wrench className="h-3.5 w-3.5" /> Tools
          </span>
          <h1 id="tools-heading" className="text-3xl font-bold leading-tight tracking-tight text-[var(--text-heading)] sm:text-4xl lg:text-5xl">
            Counter <span className="text-gradient">and personal best</span>
          </h1>
          <p className="text-sm leading-7 text-[var(--text-body)] sm:text-base">
            Reset saves the current session&apos;s highest value and when it was reached. Records stay in this browser and can be deleted.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal variant="fade-up" className="h-full">
            <GlassCard className="flex h-full flex-col items-center justify-center p-7 text-center sm:p-10">
              <span className="glass-pill rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">Counter</span>
              <div role="status" aria-label="Current counter value" aria-live="polite" aria-atomic="true" className="mt-6 text-7xl font-extrabold tracking-tight text-[var(--text-heading)] sm:text-8xl">
                <span className="text-gradient">{count}</span>
              </div>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button type="button" onClick={() => updateCount(count - 1)} aria-label="Decrease counter" className="btn-glass inline-flex h-12 w-12 items-center justify-center rounded-2xl"><Minus className="h-5 w-5" /></button>
                <button type="button" onClick={() => updateCount(count + 1)} className="btn-gradient inline-flex h-12 items-center justify-center gap-2 rounded-2xl px-6 text-sm font-bold"><Plus className="h-5 w-5" /> Add one</button>
                <button type="button" onClick={resetCounter} className="btn-glass inline-flex h-12 items-center justify-center gap-2 rounded-2xl px-4 text-sm font-semibold"><RotateCcw className="h-4 w-4" /> Reset</button>
              </div>
            </GlassCard>
          </Reveal>

          <Reveal variant="fade-up" delay={0.08} className="h-full">
            <GlassCard className="flex h-full flex-col p-7 sm:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">Highest value</p>
                  {highestValue ? (
                    <>
                      <p className="mt-2 text-6xl font-extrabold tracking-tight text-[var(--text-heading)] sm:text-7xl">{highestValue.value}</p>
                      <p className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--text-muted)]"><Clock3 className="h-4 w-4" />Reached {new Date(highestValue.createdAt).toLocaleString()}</p>
                    </>
                  ) : <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">No record yet. Increase the counter to set your highest value.</p>}
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white" style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-2))" }}><Trophy className="h-6 w-6" /></span>
              </div>

              <div className="mt-8 border-t border-[var(--border-glass)] pt-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div><h2 className="font-bold text-[var(--text-heading)]">Reset records</h2><p className="mt-1 text-xs text-[var(--text-muted)]">The session high saved each time you reset.</p></div>
                  {recordHistory.length > 0 && <button type="button" onClick={() => persist(count, sessionBest, [])} className="btn-glass rounded-xl px-3 py-2 text-xs font-semibold">Clear all</button>}
                </div>
                {recordHistory.length > 0 ? (
                  <ol className="max-h-[250px] space-y-2 overflow-y-auto pr-1">
                    {recordHistory.map((item) => (
                      <li key={item.id} className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-glass)] bg-[var(--surface-glass)] px-4 py-3">
                        <div><p className="text-sm font-semibold text-[var(--text-heading)]">Highest: {item.value}</p><p className="mt-1 text-xs text-[var(--text-muted)]">Reached {new Date(item.createdAt).toLocaleString()}</p><p className="mt-1 text-xs text-[var(--text-muted)]">Saved on reset {new Date(item.resetAt).toLocaleString()}</p></div>
                        <button type="button" aria-label={`Delete reset record ${item.value}`} onClick={() => persist(count, sessionBest, recordHistory.filter((record) => record.id !== item.id))} className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-rose-400/10 hover:text-rose-500"><Trash2 className="h-4 w-4" /></button>
                      </li>
                    ))}
                  </ol>
                ) : <p className="rounded-xl border border-dashed border-[var(--border-glass)] px-4 py-6 text-center text-sm text-[var(--text-muted)]">No reset records yet.</p>}
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
