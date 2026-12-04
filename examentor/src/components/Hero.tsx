import WhatsAppButton from "./WhatsAppButton";
import { CheckIcon } from "./Icons";

function Person({ skin, shirt }: { skin: string; shirt: string }) {
  return (
    <span
      className="person"
      style={{ "--skin": skin, "--shirt": shirt } as React.CSSProperties}
    >
      <span className="person__head" />
      <span className="person__body" />
    </span>
  );
}

function LiveClassIllustration() {
  return (
    <div
      className="live"
      role="img"
      aria-label="A live online class with a teacher, three students and a weekly CBT test score"
    >
      <div className="live__window">
        <div className="live__dots" aria-hidden="true">
          <i /> <i /> <i />
        </div>
        <div className="live__grid" aria-hidden="true">
          <div className="live__main">
            <div className="live__board">
              <b />
              <i />
              <i />
            </div>
            <Person skin="#e5b79b" shirt="#c25e3e" />
            <span className="live__badge">LIVE</span>
          </div>
          <div className="live__side">
            <div>
              <Person skin="#f0a483" shirt="#3f6fb5" />
            </div>
            <div>
              <Person skin="#d99f7d" shirt="#2f9d6b" />
            </div>
            <div>
              <Person skin="#b97d5c" shirt="#c25e3e" />
            </div>
          </div>
        </div>
        <div className="live__test" aria-hidden="true">
          <span>Weekly CBT test</span>
          <span className="live__track">
            <span className="live__fill" style={{ width: "74%" }} />
          </span>
          <strong>74%</strong>
        </div>
      </div>

      <div className="live__chips">
        <div className="chip-card">
          <span className="chip-card__tick">
            <CheckIcon />
          </span>
          <span>
            <strong>Free CBT activation</strong>
            <small>MySchool JAMB software</small>
          </span>
        </div>
        <div className="chip-card chip-card--accent">
          <strong>+40 marks</strong>
          <small>example mock to mock gain</small>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__note">Classes start January 4 · Limited seats</p>
          <h1>
            Scared of JAMB 2027? <span className="accent">Don’t panic.</span>
          </h1>
          <p className="lead">
            ExaMentor trains you for JAMB &amp; WAEC with live virtual classes,
            small groups and real exam practice. Become exam ready in 3 months.
          </p>
          <WhatsAppButton button="hero" className="btn--lg">
            Secure your seat on WhatsApp
          </WhatsAppButton>
        </div>
        <LiveClassIllustration />
      </div>
    </section>
  );
}
