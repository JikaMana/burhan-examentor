import FullPackagePicker from "./FullPackagePicker";
import CustomPlan from "./CustomPlan";
import { CheckIcon } from "./Icons";
import { PRICE_FULL_PACKAGE, formatNaira } from "../lib/pricing";
import { stagger } from "../lib/motion";

const INCLUDES = [
  "The 4 subjects JAMB requires: English plus your 3 choices",
  "Free activation of the MySchool JAMB CBT software",
  "Live classes in groups of 10 students or fewer",
  "Weekly JAMB CBT tests and assignments after every class",
  "Full 4 subject JAMB mock exams every two weeks",
  "Monthly mock comparison report for you and your parents",
];

export default function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Pricing</p>
          <h2>Choose how you want to prepare</h2>
          <p className="lead">
            Writing JAMB 2027? Our Full JAMB Package is built for you. Writing
            WAEC or NECO, or want a different mix? Build a custom plan below.
          </p>
        </div>

        <div className="pricing">
          <article className="offer" data-reveal>
            <span className="offer__badge">Recommended for JAMB 2027</span>
            <h3>Full JAMB Package</h3>
            <p className="offer__price">
              <strong>{formatNaira(PRICE_FULL_PACKAGE)}</strong>{" "}
              <span>/ month</span>
            </p>
            <ul className="ticks">
              {INCLUDES.map((item, i) => (
                <li key={item} data-reveal style={stagger(i + 2)}>
                  <span className="ticks__dot">
                    <CheckIcon className="ticks__icon" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <FullPackagePicker />
        </div>

        <p className="or-divider" data-reveal>
          or build your own custom plan
        </p>

        <CustomPlan />
      </div>
    </section>
  );
}
