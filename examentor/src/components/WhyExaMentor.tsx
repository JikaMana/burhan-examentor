import type { ComponentType, ReactNode } from "react";
import {
  ChartIcon,
  FileIcon,
  MonitorIcon,
  TargetIcon,
  UsersIcon,
  VideoIcon,
} from "./Icons";
import { spotlight, stagger } from "../lib/motion";

const seat = (i: number) => stagger(i);

/** Small decorative graphics that sit at the bottom of some cards. */
const Seats = () => (
  <div className="viz viz--seats" aria-hidden="true">
    {Array.from({ length: 10 }, (_, i) => (
      <i key={i} className={i === 9 ? "seat seat--you" : "seat"} style={seat(i)} />
    ))}
    <span className="viz__label">10 seats, no more</span>
  </div>
);

const Due = () => (
  <div className="viz viz--due" aria-hidden="true">
    <span className="viz__big">24h</span>
    <span className="viz__label">to submit and get feedback</span>
  </div>
);

const Mocks = () => (
  <div className="viz viz--mocks" aria-hidden="true">
    {Array.from({ length: 12 }, (_, i) => (
      <i
        key={i}
        className={i % 2 === 1 ? "tick tick--mock" : "tick"}
        style={seat(i)}
      />
    ))}
    <span className="viz__label">A full mock every two weeks</span>
  </div>
);

const Spark = () => (
  <div className="viz viz--spark" aria-hidden="true">
    <svg viewBox="0 0 200 60" preserveAspectRatio="none">
      <path
        pathLength="1"
        d="M2 52 C26 50 38 30 66 34 S108 14 138 22 S180 6 198 4"
      />
    </svg>
  </div>
);

const Devices = () => (
  <div className="viz viz--devices" aria-hidden="true">
    <span className="pill">Phone</span>
    <span className="pill">Laptop</span>
  </div>
);

const POINTS: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
  note?: string;
  wide?: boolean;
  dark?: boolean;
  viz?: ReactNode;
}[] = [
  {
    icon: UsersIcon,
    title: "Small live classes",
    text: "No more than 10 students per class, so your tutor knows you and your weak spots.",
    wide: true,
    viz: <Seats />,
  },
  {
    icon: FileIcon,
    title: "Assignments after every class",
    text: "Practice what you learn the same day. Submit within 24 hours and get feedback.",
    viz: <Due />,
  },
  {
    icon: MonitorIcon,
    title: "Weekly JAMB CBT tests",
    text: "Practice using JAMB CBT simulation software for free.",
    note: "Free for Full JAMB package students only.",
    dark: true,
  },
  {
    icon: TargetIcon,
    title: "Full JAMB mock exams",
    text: "Take a full JAMB mock exam every two weeks.",
    wide: true,
    viz: <Mocks />,
  },
  {
    icon: ChartIcon,
    title: "Progress you can see",
    text: "Weekly and monthly reports show your scores, strengths and what to fix next.",
    viz: <Spark />,
  },
  {
    icon: VideoIcon,
    title: "Learn from anywhere",
    text: "All classes are live and virtual. Join from your phone or laptop.",
    wide: true,
    viz: <Devices />,
  },
];

export default function WhyExaMentor() {
  return (
    <section className="section" id="why">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Why ExaMentor</p>
          <h2>Everything you need to walk into JAMB confident</h2>
          <p className="lead">
            We combine focused teaching with constant exam practice, so you
            always know where you stand.
          </p>
        </div>
        <ul className="bento">
          {POINTS.map(({ icon: Icon, title, text, note, wide, dark, viz }, i) => (
            <li
              className={`feature${wide ? " feature--wide" : ""}${dark ? " feature--dark" : ""}`}
              key={title}
              data-reveal
              style={stagger(i % 3)}
              onPointerMove={spotlight}
            >
              <span className="feature__icon">
                <Icon />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
              {note && <p className="feature__note">{note}</p>}
              {viz}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
