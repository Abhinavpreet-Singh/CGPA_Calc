"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import type { GPAResult } from "@/types";

interface HeroGPAProps {
  result: GPAResult | null;
  maxGPA: number;
}

const statusStyles: Record<NonNullable<GPAResult["status"]>, string> = {
  distinction: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  first: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  pass: "border-white/15 bg-white/5 text-white",
  risk: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  backlog: "border-red-400/30 bg-red-400/10 text-red-300",
};

const statusLabels: Record<NonNullable<GPAResult["status"]>, string> = {
  distinction: "DISTINCTION",
  first: "FIRST CLASS",
  pass: "PASS",
  risk: "AT RISK",
  backlog: "BACKLOG",
};

export default function HeroGPA({ result, maxGPA }: HeroGPAProps) {
  const spring = useSpring(result?.sgpa ?? 0, { stiffness: 80, damping: 20 });
  const display = useTransform(spring, (value) => value.toFixed(2));

  useEffect(() => {
    spring.set(result?.sgpa ?? 0);
  }, [result?.sgpa, spring]);

  return (
    <section className="py-4 md:py-6">
      <div className="mb-3 flex items-center justify-between gap-3 md:mb-4 md:gap-4">
        <p className="font-mono text-xs uppercase tracking-widest2 text-sub">
          {maxGPA === 10 ? "CGPA" : "GPA"}
        </p>
        {result ? (
          <span
            className={`rounded-full border px-3 py-1 font-mono text-[10px] tracking-widest2 ${statusStyles[result.status]}`}
          >
            {statusLabels[result.status]}
          </span>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-4">
        <div className="flex items-end gap-3">
          <motion.span className="tabular-nums text-[4.15rem] font-black leading-none tracking-[-0.08em] text-white sm:text-[4.8rem] md:text-[6.4rem]">
            {display}
          </motion.span>
          <span className="pb-2 font-mono text-sm text-sub">
            / {maxGPA.toFixed(1)}
          </span>
        </div>

        <div className="border border-border bg-surface px-3 py-2.5 text-right sm:px-4 sm:py-3">
          <p className="font-mono text-[10px] uppercase tracking-widest2 text-sub">
            Percentage
          </p>
          <p className="mt-1 text-2xl font-black tabular-nums text-white sm:text-3xl">
            {result ? result.percentage.toFixed(1) : "--"}%
          </p>
        </div>
      </div>
    </section>
  );
}
