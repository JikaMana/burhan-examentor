import WhatsAppButton from "./WhatsAppButton";
import { CalendarIcon } from "./Icons";

export default function TopBar({
  onOpenSchedule,
}: {
  onOpenSchedule: () => void;
}) {
  return (
    <header className="topbar">
      <div className="container topbar__inner">
        <a className="logo" href="#top" aria-label="ExaMentor home">
          <span className="logo__exa">Exa</span>
          <span className="logo__mentor">Mentor</span>
        </a>
        <div className="topbar__actions">
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={onOpenSchedule}
          >
            <CalendarIcon className="btn__icon" />
            Class Schedule
          </button>
          <WhatsAppButton
            button="top_bar"
            className="btn--sm"
            ariaLabel="Chat on WhatsApp"
          >
            <span>
              Chat<span className="hide-sm"> on WhatsApp</span>
            </span>
          </WhatsAppButton>
        </div>
      </div>
    </header>
  );
}
