import { useState } from "react";
import WhatsAppButton from "./WhatsAppButton";
import { CheckIcon } from "./Icons";
import { SUBJECTS, subjectName, type SubjectId } from "../data/subjects";
import { findClash } from "../lib/rules";

const REQUIRED = 3;

/** Further Mathematics is not offered separately here: JAMB Mathematics IS the Further Mathematics class. */
const OPTIONS: SubjectId[] = [
  "mathematics",
  "physics",
  "chemistry",
  "biology",
  "literature",
  "economics",
  "government",
];

/** The class a pick is taught in. Used for the pair rules. */
const classOf = (id: SubjectId): SubjectId =>
  id === "mathematics" ? "further-mathematics" : id;

const MATHS_NOTE =
  "For JAMB, Mathematics is Further Mathematics, so you’ll learn Further Mathematics. We’ve selected it for you.";

function messageFor(picked: SubjectId[]): string {
  const names = SUBJECTS.filter((s) => picked.includes(s.id)).map((s) =>
    s.id === "mathematics" ? "Mathematics (Further Mathematics class)" : s.name,
  );
  return `Hello ExaMentor, I would like to enroll for the Full JAMB Package. Subjects: English Language, ${names.join(", ")}.`;
}

export default function FullPackagePicker() {
  const [picked, setPicked] = useState<SubjectId[]>([]);
  const full = picked.length >= REQUIRED;
  const remaining = REQUIRED - picked.length;

  const toggle = (id: SubjectId) =>
    setPicked((current) => {
      if (current.includes(id)) return current.filter((p) => p !== id);
      if (current.length >= REQUIRED || findClash(id, current, classOf))
        return current;
      return [...current, id];
    });

  return (
    <div className="panel picker" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
      <h3>Build your Full JAMB package</h3>
      <p className="tip">
        JAMB candidates write English plus three subjects. English is already
        included. Pick the three subjects your course needs.
      </p>

      <ul className="options">
        <li>
          <div className="option option--locked">
            <span className="option__name">English Language</span>
            <span className="option__tag">Included</span>
          </div>
        </li>

        {OPTIONS.map((id) => {
          const selected = picked.includes(id);
          const clash = selected ? undefined : findClash(id, picked, classOf);
          const limitReached = full && !selected;
          const disabled = Boolean(clash) || limitReached;

          return (
            <li key={id}>
              <button
                type="button"
                className={`option ${selected ? "is-selected" : ""}`}
                aria-pressed={selected}
                disabled={disabled}
                onClick={() => toggle(id)}
              >
                <span className="option__name">{subjectName(id)}</span>
                {selected && (
                  <span className="option__check">
                    <CheckIcon />
                  </span>
                )}
                {clash && (
                  <span className="option__why">
                    Clashes with {subjectName(clash)}
                  </span>
                )}
              </button>
              {id === "mathematics" && selected && (
                <p className="option__note">{MATHS_NOTE}</p>
              )}
            </li>
          );
        })}
      </ul>

      <div className="pips" aria-hidden="true">
        {Array.from({ length: REQUIRED }, (_, i) => (
          <span key={i} className={`pip${i < picked.length ? " is-on" : ""}`} />
        ))}
      </div>
      <p className="progress" aria-live="polite">
        {full
          ? "You’re all set."
          : `${picked.length} of ${REQUIRED} subjects chosen. Choose ${remaining} more to enroll.`}
      </p>

      <WhatsAppButton
        button="full_jamb_package"
        message={messageFor(picked)}
        disabled={!full}
        className="btn--block"
      >
        Enroll for JAMB Package
      </WhatsAppButton>
    </div>
  );
}
