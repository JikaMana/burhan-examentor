import { useEffect, useState } from "react";
import { reducedMotion, useInView } from "../lib/motion";

interface Props {
  to: number;
  suffix?: string;
  duration?: number;
  delay?: number;
  className?: string;
}

/** A number that counts up from zero the first time it scrolls into view. */
export default function CountUp({
  to,
  suffix = "",
  duration = 1500,
  delay = 0,
  className,
}: Props) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.4);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion()) {
      setN(to);
      return;
    }
    let raf = 0;
    const timer = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - start) / duration);
        setN(Math.round(to * (1 - Math.pow(1 - k, 4))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [inView, to, duration, delay]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">
        {to}
        {suffix}
      </span>
      <span aria-hidden="true">
        {n}
        {suffix}
      </span>
    </span>
  );
}
