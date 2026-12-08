import type { ComponentType } from "react";
import {
  ChartIcon,
  FileIcon,
  MonitorIcon,
  TargetIcon,
  UsersIcon,
  VideoIcon,
} from "./Icons";

const POINTS: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
  note?: string;
}[] = [
  {
    icon: UsersIcon,
    title: "Small live classes",
    text: "No more than 10 students per class, so your tutor knows you and your weak spots.",
  },
  {
    icon: FileIcon,
    title: "Assignments after every class",
    text: "Practice what you learn the same day. Submit within 24 hours and get feedback.",
  },
  {
    icon: MonitorIcon,
    title: "Weekly JAMB CBT tests",
    text: "Practice using JAMB CBT simulation software for free.",
    note: "Free for Full JAMB package students only.",
  },
  {
    icon: TargetIcon,
    title: "Full JAMB mock exams",
    text: "Take a full JAMB mock exam every two weeks.",
  },
  {
    icon: ChartIcon,
    title: "Progress you can see",
    text: "Weekly and monthly reports show your scores, strengths and what to fix next.",
  },
  {
    icon: VideoIcon,
    title: "Learn from anywhere",
    text: "All classes are live and virtual. Join from your phone or laptop.",
  },
];

export default function WhyExaMentor() {
  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <h2>Everything you need to walk into JAMB confident</h2>
          <p className="lead">
            We combine focused teaching with constant exam practice, so you
            always know where you stand.
          </p>
        </div>
        <ul className="features">
          {POINTS.map(({ icon: Icon, title, text, note }) => (
            <li className="feature" key={title}>
              <span className="feature__icon">
                <Icon />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
              {note && <p className="feature__note">{note}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
