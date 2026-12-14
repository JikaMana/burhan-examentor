import { useCallback, useState } from "react";
import { CalendarIcon } from "./Icons";
import { stagger, useScrollProgress } from "../lib/motion";

const STEPS = [
  {
    title: "Attend live classes",
    text: "Two classes a week per subject, in small groups.",
  },
  {
    title: "Do your assignment",
    text: "Every class comes with an assignment due in 24 hours.",
  },
  {
    title: "Take your CBT test",
    text: "A 45 minute JAMB style test every week on the CBT software.",
  },
  {
    title: "Sit a full mock",
    text: "Every two weeks, a 2 hour mock across your four subjects.",
  },
  {
    title: "Review your report",
    text: "See your scores and what to improve, every week.",
  },
];

export default function HowItWorks({
  onOpenSchedule,
}: {
  onOpenSchedule: () => void;
}) {
  const [lit, setLit] = useState(0);
  const onProgress = useCallback((p: number) => {
    const count = p > 0.02 ? Math.floor(p * (STEPS.length - 1)) + 1 : 0;
    setLit((prev) => (prev === count ? prev : count));
  }, []);
  const stepsRef = useScrollProgress<HTMLOListElement>(onProgress);

  return (
    <section className="section" id="week">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">How it works</p>
          <h2>Your week with ExaMentor</h2>
          <p className="lead">
            Every subject has one weekend class, one weekday class and one JAMB
            CBT test. English has one weekend class and two JAMB CBT tests.
          </p>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={onOpenSchedule}
          >
            <CalendarIcon className="btn__icon" />
            See full schedule
          </button>
        </div>
        <ol className="steps" ref={stepsRef}>
          {STEPS.map((s, i) => (
            <li
              className={`step${i < lit ? " is-lit" : ""}`}
              key={s.title}
              data-reveal
              style={stagger(i)}
            >
              <span className="step__num" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
