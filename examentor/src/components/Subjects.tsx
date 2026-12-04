import { SUBJECTS } from "../data/subjects";

export default function Subjects() {
  return (
    <section className="section section--tint">
      <div className="container">
        <div className="section__head">
          <h2>Learn the subjects you need</h2>
          <p className="lead">
            Choose the subjects for your exam. Some pairs cannot be combined,
            because they run at the same time: Further Mathematics or
            Literature, Chemistry or Government, Physics or Economics.
          </p>
        </div>
        <ul className="chips">
          {SUBJECTS.map((s) => (
            <li className="chip" key={s.id}>
              {s.chip}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
