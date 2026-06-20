"use client";

import { useCallback, useMemo, useState } from "react";
import { calcGPA, GRADE_POINTS } from "@/lib/gpa";
import type { GradeScale, Subject } from "@/types";
import GPABar from "./GPABar";
import HeroGPA from "./HeroGPA";
import InsightBox from "./InsightBox";
import MetricGrid from "./MetricGrid";
import ModeToggle from "./ModeToggle";
import SubjectList from "./SubjectList";

const starterSubjects: Subject[] = [
  { id: createId(), name: "Data Structures", credits: 4, grade: "A+" },
  { id: createId(), name: "DBMS", credits: 3, grade: "A" },
  { id: createId(), name: "Networks", credits: 3, grade: "B+" },
];

const CONTACT_NAME = "Abhinavpreet Singh Arora";
const CONTACT_EMAIL = "aroraabhinavpreetsingh@gmail.com";

export default function Calculator() {
  const [scale, setScale] = useState<GradeScale>("10");
  const [subjects, setSubjects] = useState<Subject[]>(starterSubjects);

  const handleScaleChange = useCallback((nextScale: GradeScale) => {
    const fallbackGrade = Object.keys(GRADE_POINTS[nextScale])[0];

    setScale(nextScale);
    setSubjects((currentSubjects) =>
      currentSubjects.map((subject) => ({
        ...subject,
        grade:
          subject.grade in GRADE_POINTS[nextScale] ? subject.grade : fallbackGrade,
      })),
    );
  }, []);

  const addSubject = useCallback(() => {
    const defaultGrade = scale === "10" ? "O" : "A+";

    setSubjects((currentSubjects) => [
      ...currentSubjects,
      { id: createId(), name: "", credits: 1, grade: defaultGrade },
    ]);
  }, [scale]);

  const updateSubject = useCallback(
    (id: string, field: keyof Subject, value: string | number) => {
      setSubjects((currentSubjects) =>
        currentSubjects.map((subject) =>
          subject.id === id ? { ...subject, [field]: value } : subject,
        ),
      );
    },
    [],
  );

  const removeSubject = useCallback((id: string) => {
    setSubjects((currentSubjects) =>
      currentSubjects.filter((subject) => subject.id !== id),
    );
  }, []);

  const result = useMemo(() => calcGPA(subjects, scale), [subjects, scale]);
  const maxGPA = scale === "10" ? 10 : 4;

  return (
    <main className="min-h-dvh bg-bg px-5 py-5 text-white sm:px-6 lg:h-dvh lg:overflow-hidden lg:px-8 lg:py-6">
      <div className="mx-auto flex min-h-[calc(100dvh-2.5rem)] max-w-6xl flex-col lg:h-[calc(100dvh-3rem)] lg:min-h-0">
        <nav className="flex items-center justify-between gap-3 border-b border-border pb-3 sm:gap-4 sm:pb-4">
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest2">
              CGPA.CALC
            </p>
          </div>
          <ModeToggle value={scale} onChange={handleScaleChange} />
        </nav>

        <section className="grid min-h-0 flex-1 gap-4 py-3 sm:py-4 lg:grid-cols-[0.92fr_1.08fr] lg:overflow-hidden">
          <div className="min-w-0 lg:overflow-hidden">
            <HeroGPA result={result} maxGPA={maxGPA} />
            <MetricGrid result={result} scale={scale} />
            <GPABar sgpa={result?.sgpa} maxGPA={maxGPA} />
            <InsightBox text={result?.insight} analysis={result?.analysis} />
          </div>

          <div className="min-w-0 overflow-x-hidden border border-border bg-bg p-2.5 sm:p-3 lg:h-full lg:overflow-hidden">
            <SubjectList
              subjects={subjects}
              scale={scale}
              onAdd={addSubject}
              onUpdate={updateSubject}
              onRemove={removeSubject}
            />
          </div>
        </section>

        <footer className="mt-auto flex flex-col gap-3 border-t border-border pt-3 text-xs text-sub sm:flex-row sm:items-center sm:justify-between sm:pt-4">
          <div className="leading-5">
            <p className="font-medium text-white">{CONTACT_NAME}</p>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-sub transition-colors hover:text-white"
              >
                {CONTACT_EMAIL}
              </a>
              <a
                href="https://www.linkedin.com/in/abhinavpreet-singh-arora"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sub transition-colors hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/Abhinavpreet-Singh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sub transition-colors hover:text-white"
              >
                GitHub
              </a>
            </div>
          </div>
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-widest2 text-black transition-colors hover:bg-zinc-200"
          >
            Built for Digital Heroes
          </a>
        </footer>
      </div>
    </main>
  );
}

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return Math.random().toString(36).slice(2);
}
