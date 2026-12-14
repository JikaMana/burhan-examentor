import { useEffect, useRef, useState } from "react";
import { CalendarIcon } from "./Icons";

const LINKS = [
  { id: "why", label: "Why ExaMentor" },
  { id: "subjects", label: "Subjects" },
  { id: "week", label: "Your week" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

export default function TopBar({
  onOpenSchedule,
}: {
  onOpenSchedule: () => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState("");

  // Glass background and a thin reading-progress line once the page scrolls.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.classList.toggle("is-scrolled", y > 8);
      el.style.setProperty("--sp", max > 0 ? String(Math.min(1, y / max)) : "0");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Highlight the link of the section currently in the middle of the screen.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const targets = ["top", ...LINKS.map((l) => l.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            setActive(entry.target.id === "top" ? "" : entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <header className="topbar" ref={ref}>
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
          <span className="brand__by" aria-hidden="true">
            <span>by</span>
            <img src="/burhan-logo.png" alt="" height={26} />
          </span>
        </a>

        <nav className="nav" aria-label="Page sections">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? "is-active" : undefined}
              aria-current={active === l.id ? "location" : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="btn btn--dark btn--sm"
          onClick={onOpenSchedule}
        >
          <CalendarIcon className="btn__icon" />
          Class Schedule
        </button>
      </div>
      <span className="topbar__progress" aria-hidden="true" />
    </header>
  );
}
