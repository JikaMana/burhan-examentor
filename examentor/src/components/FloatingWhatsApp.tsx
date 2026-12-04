import WhatsAppButton from "./WhatsAppButton";

/** Stays on screen at all times  */
export default function FloatingWhatsApp() {
  return (
    <div className="float">
      <WhatsAppButton
        button="floating"
        className="btn--round"
        ariaLabel="Chat with ExaMentor on WhatsApp"
      />
    </div>
  );
}
