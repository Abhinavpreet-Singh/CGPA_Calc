import type { GPAResult, GradeScale, Subject } from "@/types";

export const GRADE_POINTS: Record<GradeScale, Record<string, number>> = {
  "10": { O: 10, "A+": 9, A: 8, "B+": 7, B: 6, C: 5, P: 4, F: 0 },
  "4": {
    "A+": 4,
    A: 4,
    "A-": 3.7,
    "B+": 3.3,
    B: 3,
    "B-": 2.7,
    "C+": 2.3,
    C: 2,
    "C-": 1.7,
    D: 1,
    F: 0,
  },
};

export function calcGPA(subjects: Subject[], scale: GradeScale): GPAResult | null {
  const gradeMap = GRADE_POINTS[scale];
  const validSubjects = subjects.filter(
    (subject) => subject.credits > 0 && subject.grade in gradeMap,
  );

  if (validSubjects.length === 0) {
    return null;
  }

  const totalCredits = validSubjects.reduce(
    (sum, subject) => sum + subject.credits,
    0,
  );
  const weightedSum = validSubjects.reduce(
    (sum, subject) => sum + gradeMap[subject.grade] * subject.credits,
    0,
  );
  const sgpa = weightedSum / totalCredits;
  const maxGPA = scale === "10" ? 10 : 4;
  const percentage =
    scale === "10" ? Math.max(0, (sgpa - 0.75) * 10) : (sgpa / 4) * 100;
  const backlogs = validSubjects.filter((subject) => subject.grade === "F").length;

  const letter = getLetterGrade(sgpa, scale);
  const status =
    backlogs > 0
      ? "backlog"
      : sgpa >= maxGPA * 0.85
        ? "distinction"
        : sgpa >= maxGPA * 0.65
          ? "first"
          : sgpa >= maxGPA * 0.4
            ? "pass"
            : "risk";

  return {
    sgpa,
    percentage,
    letter,
    backlogs,
    totalCredits,
    status,
    insight: getInsight(validSubjects, gradeMap, weightedSum, totalCredits, backlogs),
    analysis: getAnalysis(validSubjects, gradeMap, totalCredits, backlogs),
  };
}

function getLetterGrade(sgpa: number, scale: GradeScale) {
  if (scale === "10") {
    if (sgpa >= 9) return "O";
    if (sgpa >= 8) return "A+";
    if (sgpa >= 7) return "A";
    if (sgpa >= 6) return "B+";
    if (sgpa >= 5) return "B";
    if (sgpa >= 4) return "C";
    return "F";
  }

  if (sgpa >= 3.7) return "A";
  if (sgpa >= 3.3) return "A-";
  if (sgpa >= 3) return "B+";
  if (sgpa >= 2.7) return "B";
  if (sgpa >= 2) return "C";
  if (sgpa >= 1) return "D";
  return "F";
}

function getInsight(
  subjects: Subject[],
  gradeMap: Record<string, number>,
  weightedSum: number,
  totalCredits: number,
  backlogs: number,
) {
  if (backlogs > 0) {
    return `${backlogs} backlog${backlogs > 1 ? "s" : ""} detected. Clear those first, then chase the next GPA jump.`;
  }

  const weakest = [...subjects]
    .filter((subject) => subject.grade !== "F")
    .sort((a, b) => gradeMap[a.grade] - gradeMap[b.grade])[0];
  const grades = Object.keys(gradeMap);
  const nextGrade = weakest ? grades[grades.indexOf(weakest.grade) - 1] : undefined;

  if (!weakest || !nextGrade) {
    return `Clean sheet across ${totalCredits} credits. Current GPA is ${(
      weightedSum / totalCredits
    ).toFixed(2)}.`;
  }

  const upgradedWeightedSum =
    weightedSum -
    gradeMap[weakest.grade] * weakest.credits +
    gradeMap[nextGrade] * weakest.credits;
  const upgradedGPA = upgradedWeightedSum / totalCredits;

  return `Upgrade ${weakest.name || "your weakest subject"} from ${weakest.grade} to ${nextGrade} to reach ${upgradedGPA.toFixed(2)}.`;
}

function getAnalysis(
  subjects: Subject[],
  gradeMap: Record<string, number>,
  totalCredits: number,
  backlogs: number,
) {
  const sortedByGrade = [...subjects].sort(
    (a, b) => gradeMap[a.grade] - gradeMap[b.grade],
  );
  const sortedByCredits = [...subjects].sort((a, b) => b.credits - a.credits);
  const weakest = sortedByGrade[0];
  const strongest = sortedByGrade[sortedByGrade.length - 1];
  const heaviest = sortedByCredits[0];
  const subjectLabel = subjects.length === 1 ? "subject" : "subjects";

  return [
    `${subjects.length} ${subjectLabel} · ${totalCredits} credits counted.`,
    `Strongest: ${strongest?.name || "subject"} (${strongest?.grade || "--"}). Weakest: ${weakest?.name || "subject"} (${weakest?.grade || "--"}).`,
    backlogs > 0
      ? `${backlogs} backlog${backlogs > 1 ? "s" : ""} need attention first.`
      : `Highest impact: ${heaviest?.name || "subject"} at ${heaviest?.credits || 0} credits.`,
  ];
}
