import type { SubjectId } from "../data/subjects";

/** Subjects scheduled at the same time. A student can take only one of each pair. */
const PAIRS: [SubjectId, SubjectId][] = [
  ["further-mathematics", "literature"],
  ["chemistry", "government"],
  ["physics", "economics"],
];

export function partnerOf(id: SubjectId): SubjectId | undefined {
  for (const [a, b] of PAIRS) {
    if (id === a) return b;
    if (id === b) return a;
  }
  return undefined;
}

/**
 * Returns the already-selected subject that blocks `id`, or undefined if
 * nothing blocks it. `resolve` maps a subject to the class it is taught in
 * (the Full JAMB Package teaches Mathematics as Further Mathematics).
 */
export function findClash(
  id: SubjectId,
  selected: SubjectId[],
  resolve: (id: SubjectId) => SubjectId = (x) => x,
): SubjectId | undefined {
  const partner = partnerOf(resolve(id));
  if (!partner) return undefined;
  return selected.find((s) => resolve(s) === partner);
}
