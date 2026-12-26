"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export function Typewriter({ phrases }: { phrases: readonly string[] }) {
  const reduced = useReducedMotion();
  const [state, setState] = useState({ phrase: 0, length: 0, deleting: false });
  const current = phrases[state.phrase] ?? "";

  useEffect(() => {
    if (reduced) return;
    const atEnd = !state.deleting && state.length === current.length;
    const atStart = state.deleting && state.length === 0;
    const timer = setTimeout(() => {
      setState((s) => {
        if (atEnd) return { ...s, deleting: true };
        if (atStart) return { phrase: (s.phrase + 1) % phrases.length, length: 0, deleting: false };
        return { ...s, length: s.length + (s.deleting ? -1 : 1) };
      });
    }, atEnd ? 2000 : state.deleting ? 22 : 45);
    return () => clearTimeout(timer);
  }, [state, current, phrases.length, reduced]);

  return (
    <p className="min-h-[3.5em] font-mono text-base leading-relaxed sm:text-lg">
      <span className="sr-only">{phrases.join(". ")}</span>
      <span aria-hidden>
        {reduced ? phrases[0] : current.slice(0, state.length)}
        {!reduced && <span className="caret" />}
      </span>
    </p>
  );
}
