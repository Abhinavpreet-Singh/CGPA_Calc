"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { GradeScale, Subject } from "@/types";
import SubjectRow from "./SubjectRow";

interface SubjectListProps {
  subjects: Subject[];
  scale: GradeScale;
  onAdd: () => void;
  onUpdate: (id: string, field: keyof Subject, value: string | number) => void;
  onRemove: (id: string) => void;
}

export default function SubjectList({
  subjects,
  scale,
  onAdd,
  onUpdate,
  onRemove,
}: SubjectListProps) {
  return (
    <section className="flex h-full min-h-0 flex-col">
      <div className="mb-2 flex shrink-0 items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-widest2 text-sub">
          Subjects
        </p>
        <button
          type="button"
          onClick={onAdd}
          className="rounded-full border border-border px-3 py-2 font-mono text-[10px] uppercase tracking-widest2 text-white transition-colors hover:border-white"
        >
          Add subject
        </button>
      </div>

      <div className="sleek-scrollbar min-h-0 space-y-1.5 overflow-x-hidden pr-1 lg:flex-1 lg:overflow-y-auto">
        <AnimatePresence initial={false}>
          {subjects.map((subject) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.18 }}
            >
              <SubjectRow
                subject={subject}
                scale={scale}
                onUpdate={onUpdate}
                onRemove={onRemove}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
