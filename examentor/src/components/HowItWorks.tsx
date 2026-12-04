import { CalendarIcon } from './Icons';

const STEPS = [
  { title: 'Attend live classes', text: 'Two classes a week per subject, in small groups.' },
  { title: 'Do your assignment', text: 'Every class comes with an assignment due in 24 hours.' },
  { title: 'Take your CBT test', text: 'A 45 minute JAMB style test every week on the CBT software.' },
  { title: 'Sit a full mock', text: 'Every two weeks, a 2 hour mock across your four subjects.' },
  { title: 'Review your report', text: 'See your scores and what to improve, every week.' },
];

export default function HowItWorks({ onOpenSchedule }: { onOpenSchedule: () => void }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <h2>Your week with ExaMentor</h2>
          <p className="lead">
            Every subject has a weekend class (1 hr 30 min) and a weekday evening class (1 hr). English
            meets on Saturdays, with two tests a week. Class times are confirmed before you start.
          </p>
          <button type="button" className="btn btn--ghost" onClick={onOpenSchedule}>
            <CalendarIcon className="btn__icon" />
            Class Schedule
          </button>
        </div>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li className="step" key={s.title}>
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
