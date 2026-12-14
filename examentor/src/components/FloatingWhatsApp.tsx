import { useEffect, useState } from "react";
import WhatsAppButton from "./WhatsAppButton";
import { QUESTION_MESSAGE } from "../config";

/** Slides in once the visitor has scrolled past the hero (see .float in index.css). */
export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`float${visible ? " is-visible" : ""}`}>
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
