"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { GRADE_POINTS } from "@/lib/gpa";
import type { GradeScale, Subject } from "@/types";

interface SubjectRowProps {
  subject: Subject;
  scale: GradeScale;
  onUpdate: (id: string, field: keyof Subject, value: string | number) => void;
  onRemove: (id: string) => void;
}

export default function SubjectRow({
  subject,
  scale,
  onUpdate,
  onRemove,
}: SubjectRowProps) {
  const [isGradeOpen, setIsGradeOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState({
    left: 0,
    top: 0,
    maxHeight: 244,
  });
  const gradeButtonRef = useRef<HTMLButtonElement>(null);
  const grades = Object.keys(GRADE_POINTS[scale]);
  const activeGrade = grades.includes(subject.grade) ? subject.grade : grades[0];
  const menuWidth = 88;
  const viewportGap = 12;

  useLayoutEffect(() => {
    if (!isGradeOpen || !gradeButtonRef.current) return;

    const updateMenuPosition = () => {
      const rect = gradeButtonRef.current?.getBoundingClientRect();
      if (!rect) return;

      const centeredLeft = rect.left + rect.width / 2 - menuWidth / 2;
      const clampedLeft = Math.min(
        window.innerWidth - menuWidth - viewportGap,
        Math.max(viewportGap, centeredLeft),
      );
      const idealHeight = Math.min(244, grades.length * 36 + 8);
      const belowSpace = window.innerHeight - rect.bottom - viewportGap;
      const aboveSpace = rect.top - viewportGap;
      const shouldOpenAbove = belowSpace < idealHeight && aboveSpace > belowSpace;
      const availableHeight = shouldOpenAbove ? aboveSpace : belowSpace;
      const maxHeight = Math.max(112, Math.min(idealHeight, availableHeight));

      setMenuPosition({
        left: clampedLeft,
        top: shouldOpenAbove ? rect.top - maxHeight - 6 : rect.bottom + 6,
        maxHeight,
      });
    };

    updateMenuPosition();
    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);

    return () => {
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
    };
  }, [grades.length, isGradeOpen]);

  useEffect(() => {
    if (!isGradeOpen) return;

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (gradeButtonRef.current?.contains(event.target as Node)) return;
      setIsGradeOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsidePress);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePress);
    };
  }, [isGradeOpen]);

  return (
    <div className="grid grid-cols-[1fr_76px] items-center gap-2 border border-border bg-surface p-2 sm:grid-cols-[1fr_64px_78px_28px]">
      <input
        value={subject.name}
        onChange={(event) => onUpdate(subject.id, "name", event.target.value)}
        placeholder="Subject"
        className="min-w-0 bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-muted"
      />
      <button
        type="button"
        onClick={() => onRemove(subject.id)}
        aria-label={`Remove ${subject.name || "subject"}`}
        className="h-9 text-xl leading-none text-muted transition-colors hover:text-white sm:order-last"
      >
        x
      </button>
      <input
        type="number"
        min="1"
        max="10"
        value={subject.credits}
        onChange={(event) =>
          onUpdate(subject.id, "credits", Number(event.target.value))
        }
        aria-label={`${subject.name || "Subject"} credits`}
        className="bg-bg px-2 py-2 text-center font-mono text-sm text-white outline-none"
      />
      <div className="relative">
        <button
          ref={gradeButtonRef}
          type="button"
          onClick={() => setIsGradeOpen((open) => !open)}
          aria-expanded={isGradeOpen}
          aria-label={`${subject.name || "Subject"} grade`}
          className="w-full bg-bg px-2 py-2 text-center font-mono text-sm text-white outline-none ring-1 ring-transparent transition-colors hover:bg-border focus:ring-white/30"
        >
          {activeGrade}
        </button>
        {isGradeOpen
          ? createPortal(
              <div
                className="sleek-scrollbar fixed z-50 overflow-y-auto overflow-x-hidden border border-border bg-bg p-1 shadow-2xl shadow-black/60"
                onPointerDown={(event) => event.stopPropagation()}
                style={{
                  left: menuPosition.left,
                  top: menuPosition.top,
                  width: menuWidth,
                  maxHeight: menuPosition.maxHeight,
                }}
              >
                {grades.map((grade) => (
                  <button
                    key={grade}
                    type="button"
                    onClick={() => {
                      onUpdate(subject.id, "grade", grade);
                      setIsGradeOpen(false);
                    }}
                    className={`block w-full px-3 py-2 text-center font-mono text-xs transition-colors ${
                      grade === activeGrade
                        ? "bg-white text-black"
                        : "text-sub hover:bg-surface hover:text-white"
                    }`}
                  >
                    {grade}
                  </button>
                ))}
              </div>,
              document.body,
            )
          : null}
      </div>
    </div>
  );
}
