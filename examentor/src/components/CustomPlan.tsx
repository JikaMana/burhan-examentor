import { useState } from "react";
import WhatsAppButton from "./WhatsAppButton";
import { CheckIcon } from "./Icons";
import { SUBJECTS, subjectName, type SubjectId } from "../data/subjects";
import { findClash } from "../lib/rules";
import { useTween } from "../lib/motion";
import {
  DISCOUNT_FROM,
  MAX_CUSTOM_SUBJECTS,
  PLAN_MONTHS,
  PRICE_DISCOUNTED,
  formatNaira,
  monthlyFee,
  priceLines,
  rateFor,
} from "../lib/pricing";

export default function CustomPlan() {
  const [selected, setSelected] = useState<SubjectId[]>([]);
  const count = selected.length;
  const atMax = count >= MAX_CUSTOM_SUBJECTS;

  const toggle = (id: SubjectId) =>
    setSelected((current) => {
      if (current.includes(id)) return current.filter((s) => s !== id);
      if (current.length >= MAX_CUSTOM_SUBJECTS || findClash(id, current))
        return current;
      return [...current, id];
    });

  // Keep lines in the same order as the subject list, whatever order they were tapped in.
  const ordered = SUBJECTS.map((s) => s.id).filter((id) =>
    selected.includes(id),
  );
  const lines = priceLines(ordered);
  const fee = monthlyFee(ordered);
  const shownFee = useTween(fee);
  const shownTotal = useTween(fee * PLAN_MONTHS);

  let hint: string;
  if (count === 0)
    hint = `Pick your subjects. Take ${DISCOUNT_FROM} or more and every subject except English drops to ${formatNaira(PRICE_DISCOUNTED)}.`;
  else if (count < DISCOUNT_FROM)
    hint = `Add ${DISCOUNT_FROM - count} more for the ${formatNaira(PRICE_DISCOUNTED)} rate`;
  else if (atMax)
    hint = `You’re on the ${formatNaira(PRICE_DISCOUNTED)} rate. That’s the most subjects you can take (${MAX_CUSTOM_SUBJECTS}).`;
  else hint = `You’re on the ${formatNaira(PRICE_DISCOUNTED)} rate.`;

  const message = `Hello ExaMentor, I would like to enroll with a custom plan. Subjects: ${ordered.map(subjectName).join(", ")}. Estimated fee: ${formatNaira(fee)} per month.`;

  return (
    <div className="custom panel" data-reveal>
      <div className="custom__head">
        <h3>Not taking the full package?</h3>
        <p className="lead">
          Pick any subjects and see your monthly fee. Take 4 or more subjects
          and every subject except English drops to{" "}
          {formatNaira(PRICE_DISCOUNTED)}. You can take up to{" "}
          {MAX_CUSTOM_SUBJECTS}.
        </p>
      </div>

      <div className="custom__body">
        <ul className="tiles" aria-label="Choose your subjects">
          {SUBJECTS.map((s) => {
            const isSelected = selected.includes(s.id);
            const clash = isSelected ? undefined : findClash(s.id, selected);
            const disabled = Boolean(clash) || (atMax && !isSelected);
            const price = rateFor(s.id, isSelected ? count : count + 1);

            return (
              <li key={s.id}>
                <button
                  type="button"
                  className={`tile ${isSelected ? "is-selected" : ""}`}
                  aria-pressed={isSelected}
                  disabled={disabled}
                  onClick={() => toggle(s.id)}
                >
                  <span className="tile__name">{s.name}</span>
                  <span className="tile__price">{formatNaira(price)}</span>
                  {isSelected && (
                    <span className="tile__check">
                      <CheckIcon />
                    </span>
                  )}
                  {clash && (
                    <span className="tile__why">
                      Clashes with {subjectName(clash)}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <aside className="summary" aria-live="polite">
          <h4>Your monthly fee</h4>
          {count === 0 ? (
            <p className="summary__empty">No subjects picked yet.</p>
          ) : (
            <ul className="summary__lines">
              {lines.map((l) => (
                <li key={l.id}>
                  <span>{subjectName(l.id)}</span>
                  <span>{formatNaira(l.price)}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="summary__fee">
            <strong>{formatNaira(shownFee)}</strong> <span>/ month</span>
          </p>
          <p className="summary__total">
            {PLAN_MONTHS} month total:{" "}
            <strong>{formatNaira(shownTotal)}</strong>
          </p>
          <p className="summary__hint">{hint}</p>
          <WhatsAppButton
            button="custom_plan"
            message={message}
            disabled={count === 0}
            className="btn--block"
          >
            Enroll Now
          </WhatsAppButton>
        </aside>
      </div>
    </div>
  );
}
