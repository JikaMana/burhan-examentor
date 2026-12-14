import { useState } from "react";
import { SUBJECTS, subjectName, type SubjectId } from "../data/subjects";
import { partnerOf } from "../lib/rules";
import { stagger } from "../lib/motion";

const DEFAULT_HINT =
  "Tap or hover a subject to see which one it can’t be combined with.";

export default function Subjects() {
  const [hover, setHover] = useState<SubjectId | null>(null);
  const [pinned, setPinned] = useState<SubjectId | null>(null);
  const focus = hover ?? pinned;
  const partner = focus ? partnerOf(focus) : undefined;

  let hint = DEFAULT_HINT;
  if (focus && partner)
    hint = `${subjectName(focus)} and ${subjectName(partner)} run at the same time, so you pick one.`;
  else if (focus)
    hint = `${subjectName(focus)} has no clash. You can take it with any other subject.`;

  return (
    <section className="section section--tint" id="subjects">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Subjects</p>
          <h2>Learn the subjects you need</h2>
          <p className="lead">
            Choose the subjects for your exam. Some pairs cannot be combined,
            because they run at the same time: Further Mathematics or
            Literature, Chemistry or Government, Physics or Economics.
          </p>
        </div>
        <ul className={`chips${focus ? " has-focus" : ""}`}>
          {SUBJECTS.map((s, i) => {
            const isActive = focus === s.id;
            const isPartner = partner === s.id;
            return (
              <li key={s.id} data-reveal style={stagger(i % 5)}>
                <button
                  type="button"
                  className={`chip${isActive ? " is-active" : ""}${isPartner ? " is-partner" : ""}`}
                  aria-pressed={pinned === s.id}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setHover(s.id);
                  }}
                  onPointerLeave={() => setHover(null)}
                  onFocus={() => setHover(s.id)}
                  onBlur={() => setHover(null)}
                  onClick={() => setPinned(pinned === s.id ? null : s.id)}
                >
                  {s.chip}
                  {isPartner && <span className="chip__tag">Same time</span>}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="subjects__hint" aria-live="polite">
          {hint}
        </p>
      </div>
    </section>
  );
}
