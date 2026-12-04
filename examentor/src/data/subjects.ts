export type SubjectId =
  | "mathematics"
  | "physics"
  | "chemistry"
  | "biology"
  | "english"
  | "literature"
  | "economics"
  | "government"
  | "further-mathematics";

export interface Subject {
  id: SubjectId;
  /** Full name, used in pickers, summaries and WhatsApp messages. */
  name: string;
  /** Short name, used on the subject chips. */
  chip: string;
}

/** The 9 subjects, in display order. */
export const SUBJECTS: Subject[] = [
  { id: "mathematics", name: "Mathematics", chip: "Mathematics" },
  { id: "physics", name: "Physics", chip: "Physics" },
  { id: "chemistry", name: "Chemistry", chip: "Chemistry" },
  { id: "biology", name: "Biology", chip: "Biology" },
  { id: "english", name: "English Language", chip: "English" },
  { id: "literature", name: "Literature in English", chip: "Literature" },
  { id: "economics", name: "Economics", chip: "Economics" },
  { id: "government", name: "Government", chip: "Government" },
  {
    id: "further-mathematics",
    name: "Further Mathematics",
    chip: "Further Mathematics",
  },
];

export const subjectName = (id: SubjectId): string =>
  SUBJECTS.find((s) => s.id === id)?.name ?? id;
