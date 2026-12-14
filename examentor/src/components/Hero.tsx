import { CheckIcon, ArrowRightIcon } from "./Icons";
import CountUp from "./CountUp";
import { stagger, useHeroScroll, usePointerParallax } from "../lib/motion";

const LEARNING_IMAGE = "/hero.webp";

export default function Hero({
  onOpenSchedule,
}: {
  onOpenSchedule: () => void;
}) {
  const scrollRef = useHeroScroll<HTMLDivElement>();
  const pointerRef = usePointerParallax<HTMLDivElement>();

  return (
    <section
      className="hero"
      id="top">
      <div className="container hero__copy">
        <p
          className="hero__note"
          data-rise
          style={stagger(0)}>
          Classes start January 4
        </p>
        <h1
          data-rise
          style={stagger(1)}>
          Scared of JAMB 2027? <em>Don’t panic.</em>
        </h1>
        <p
          className="lead lead--hero"
          data-rise
          style={stagger(2)}>
          ExaMentor will prepare you for JAMB, WAEC and NECO with live virtual
          classes, small groups and real exam practice. Become exam ready in 3
          months.
        </p>
        <div
          className="hero__actions"
          data-rise
          style={stagger(3)}>
          <a
            className="btn btn--dark btn--lg"
            href="#pricing">
            Choose your plan
          </a>
          <button
            type="button"
            className="btn btn--link btn--lg"
            onClick={onOpenSchedule}>
            See class schedule
            <ArrowRightIcon className="btn__icon" />
          </button>
        </div>
      </div>

      <div
        className="container hero__stage-wrap"
        data-rise
        style={stagger(4)}>
        <div
          className="stage"
          ref={scrollRef}>
          <div
            className="stage__pointer"
            ref={pointerRef}>
            <div className="stage__frame">
              <img
                src={LEARNING_IMAGE}
                alt="A student in a school shirt taking notes while watching a live maths class on a laptop"
                width="1080"
                height="607"
                fetchpriority="high"
              />
            </div>

            <div
              className="glass glass--live"
              aria-hidden="true">
              <span className="eq">
                <i /> <i /> <i /> <i />
              </span>
              <span>
                <strong>Live class</strong>
                <small>Max 10 students</small>
              </span>
              <span className="live-tag">LIVE</span>
            </div>

            <div
              className="glass glass--test"
              aria-hidden="true">
              <div className="glass__row">
                <span>Weekly CBT test</span>
                <strong>
                  <CountUp
                    to={74}
                    suffix="%"
                    delay={900}
                    duration={1600}
                  />
                </strong>
              </div>
              <span className="mini-track">
                <span className="mini-fill" />
              </span>
            </div>

            <div className="glass glass--free">
              <span className="glass__tick">
                <CheckIcon />
              </span>
              <span>
                <strong>Free CBT activation</strong>
                <small>Full JAMB package students only</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
