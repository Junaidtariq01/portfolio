"use client";

import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
} from "framer-motion";
import { useEffect, useRef } from "react";

const AnimatedCounter = ({ targetValue }: { targetValue: number }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;
    const animation = animate(count, targetValue, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    });
    return animation.stop;
  }, [isInView, targetValue, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

export default AnimatedCounter;
