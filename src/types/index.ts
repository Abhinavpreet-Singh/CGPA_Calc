export type GradeScale = "10" | "4";

export interface Subject {
  id: string;
  name: string;
  credits: number;
  grade: string;
}

export interface GPAResult {
  sgpa: number;
  percentage: number;
  letter: string;
  backlogs: number;
  totalCredits: number;
  status: "distinction" | "first" | "pass" | "risk" | "backlog";
  insight: string;
  analysis: string[];
}
