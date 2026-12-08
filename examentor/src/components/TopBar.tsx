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
          <span className="logo">
            <span className="logo__exa">Exa</span>
            <span className="logo__mentor">Mentor</span>
          </span>
          <span className="brand__partner">
            <span>Burhan</span> <span>Tutors</span>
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
