import { ASSESSMENT_PLATFORM_URL } from "../config";
import { track } from "../lib/analytics";

const WEEKLY = [
  { label: "Class attendance", pct: 30 },
  { label: "Assignment completion", pct: 30 },
  { label: "JAMB test performance", pct: 40 },
];

const MOCKS = [
  { label: "First mock", score: 180 },
  { label: "Second mock", score: 220 },
];
const MOCK_SCALE = 250;

const platformHref = /^https?:\/\//.test(ASSESSMENT_PLATFORM_URL)
  ? ASSESSMENT_PLATFORM_URL
  : `https://${ASSESSMENT_PLATFORM_URL}`;

export default function Assessment() {
  if (ASSESSMENT_PLATFORM_URL) {
    return (
      <section className="section section--tint">
        <div className="container">
          <div className="section__head">
            <h2>Know exactly how you’re doing</h2>
            <p className="lead">
              Our student assessment platform tracks every class, assignment and
              test, then turns it into clear reports for you and your parents.
            </p>
            <a
              className="btn btn--ghost"
              href={platformHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("assessment_platform_click")}
            >
              Go to Assessment Platform
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section section--tint">
      <div className="container">
        <div className="section__head">
          <h2>Know exactly how you’re doing</h2>
          <p className="lead">
            Our online platform tracks every class, assignment and test, then
            turns it into clear reports for you and your parents.
          </p>
        </div>

        <div className="assess">
          <div className="panel">
            <h3>Your weekly score</h3>
            <ul className="meters">
              {WEEKLY.map((w) => (
                <li key={w.label}>
                  <div className="meter__row">
                    <span>{w.label}</span>
                    <strong>{w.pct}%</strong>
                  </div>
                  <div className="meter" aria-hidden="true">
                    <span
                      className="meter__fill"
                      style={{ width: `${w.pct * 2}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="panel__note">
              Parents receive the weekly report on the platform and by email,
              with subject scores, strengths, weak areas and recommendations.
            </p>
          </div>

          <div className="panel">
            <h3>Monthly mock progress</h3>
            <p className="panel__note panel__note--top">
              Two full mocks a month, compared side by side. Example:
            </p>
            <ul className="meters">
              {MOCKS.map((m) => (
                <li key={m.label}>
                  <div className="meter__row">
                    <span>{m.label}</span>
                    <strong>{m.score}</strong>
                  </div>
                  <div className="meter" aria-hidden="true">
                    <span
                      className="meter__fill meter__fill--clay"
                      style={{ width: `${(m.score / MOCK_SCALE) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="gain">+40 marks improvement</p>
          </div>
        </div>
      </div>
    </section>
  );
}
