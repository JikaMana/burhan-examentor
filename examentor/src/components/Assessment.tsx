import { ASSESSMENT_PLATFORM_URL } from "../config";
import { track } from "../lib/analytics";
import { stagger } from "../lib/motion";
import CountUp from "./CountUp";
import { ArrowRightIcon } from "./Icons";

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
      <section className="section section--tint" id="assessment">
        <div className="container">
          <div className="band" data-reveal="scale">
            <div className="band__copy">
              <p className="eyebrow eyebrow--light">Assessment platform</p>
              <h2>Know exactly how you’re doing</h2>
              <p className="lead">
                Our student assessment platform tracks every class, assignment
                and test, then turns it into clear reports for you and your
                parents.
              </p>
              <a
                className="btn btn--light btn--lg"
                href={platformHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("assessment_platform_click")}
              >
                Go to Assessment Platform
                <ArrowRightIcon className="btn__icon" />
              </a>
            </div>

            {/* Decorative preview: no figures, just the idea of a dashboard. */}
            <div className="band__art" aria-hidden="true">
              <div className="dash">
                <div className="dash__bars">
                  <span style={{ "--w": "82%" } as React.CSSProperties} />
                  <span style={{ "--w": "64%" } as React.CSSProperties} />
                  <span style={{ "--w": "91%" } as React.CSSProperties} />
                </div>
                <svg className="dash__spark" viewBox="0 0 200 70">
                  <path
                    pathLength="1"
                    d="M2 60 C30 58 44 36 72 40 S116 14 146 24 S184 8 198 5"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section section--tint" id="assessment">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Reports</p>
          <h2>Know exactly how you’re doing</h2>
          <p className="lead">
            Our online platform tracks every class, assignment and test, then
            turns it into clear reports for you and your parents.
          </p>
        </div>

        <div className="assess">
          <div className="panel" data-reveal>
            <h3>Your weekly score</h3>
            <ul className="meters">
              {WEEKLY.map((w, i) => (
                <li key={w.label} style={stagger(i)}>
                  <div className="meter__row">
                    <span>{w.label}</span>
                    <strong>
                      <CountUp to={w.pct} suffix="%" delay={i * 150} />
                    </strong>
                  </div>
                  <div className="meter" aria-hidden="true">
                    <span
                      className="meter__fill"
                      style={
                        {
                          "--w": `${w.pct * 2}%`,
                          "--d": i,
                        } as React.CSSProperties
                      }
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

          <div className="panel" data-reveal style={stagger(1)}>
            <h3>Monthly mock progress</h3>
            <p className="panel__note panel__note--top">
              Two full mocks a month, compared side by side. Example:
            </p>
            <ul className="meters">
              {MOCKS.map((m, i) => (
                <li key={m.label}>
                  <div className="meter__row">
                    <span>{m.label}</span>
                    <strong>
                      <CountUp to={m.score} delay={i * 250} />
                    </strong>
                  </div>
                  <div className="meter" aria-hidden="true">
                    <span
                      className="meter__fill meter__fill--clay"
                      style={
                        {
                          "--w": `${(m.score / MOCK_SCALE) * 100}%`,
                          "--d": i * 2,
                        } as React.CSSProperties
                      }
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="gain">
              +<CountUp to={40} delay={600} /> marks improvement
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
