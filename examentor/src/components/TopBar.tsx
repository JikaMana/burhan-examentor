import { CalendarIcon } from "./Icons";

export default function TopBar({
  onOpenSchedule,
}: {
  onOpenSchedule: () => void;
}) {
  return (
    <header className="topbar">
      <div className="container topbar__inner">
        <a
          className="brand"
          href="#top"
          aria-label="ExaMentor by Burhan Tutors, back to top"
        >
          <img
            className="logo-pic"
            src="public/og-preview.jpeg"
            height={70}
            width={70}
          />
          <span className="logo">
            <span className="logo__exa">Exa</span>
            <span className="logo__mentor">Mentor</span>
          </span>
        </a>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={onOpenSchedule}
        >
          <CalendarIcon className="btn__icon" />
          Class Schedule
        </button>
      </div>
    </header>
  );
}
