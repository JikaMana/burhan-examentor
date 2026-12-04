import WhatsAppButton from "./WhatsAppButton";

export default function FinalCTA() {
  return (
    <section className="final">
      <div className="container final__inner">
        <h2>Your seat is waiting. Don’t panic. Prepare.</h2>
        <p className="lead">
          Classes start January 4 and seats are limited. Message us on WhatsApp
          to secure yours today.
        </p>
        <WhatsAppButton button="final_banner" className="btn--lg">
          Message us on WhatsApp
        </WhatsAppButton>
        <p className="final__tagline">Learn, Understand &amp; Excel.</p>
      </div>
    </section>
  );
}
