import WhatsAppButton from "./WhatsAppButton";
import { QUESTION_MESSAGE } from "../config";

/** Stays on screen at all times (see .float in index.css). For general questions only. */
export default function FloatingWhatsApp() {
  return (
    <div className="float">
      <WhatsAppButton
        button="floating"
        message={QUESTION_MESSAGE}
        className="btn--float"
        ariaLabel="Ask a question on WhatsApp"
      >
        <span className="btn--float__label">Questions?</span>
      </WhatsAppButton>
    </div>
  );
}
