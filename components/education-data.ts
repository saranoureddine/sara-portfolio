export type EducationRecord = {
  period: string;
  title: string;
  field: string;
  institution: string;
  accent: "mint" | "cyan";
};

export const educationRecords: EducationRecord[] = [
  { period: "2021 — 2024", title: "Bachelor's Degree", field: "Business Computer", institution: "Lebanese University", accent: "mint" },
  { period: "2024 — 2026", title: "Master's Degree", field: "Information Systems Engineering", institution: "Lebanese University", accent: "cyan" },
];
