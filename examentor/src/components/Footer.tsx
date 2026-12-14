import { SITE_HOST } from "../config";

const LINKS = [
  { href: "#why", label: "Why ExaMentor" },
  { href: "#subjects", label: "Subjects" },
  { href: "#week", label: "Your week" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <span className="logo footer__logo">
            <span className="logo__exa">Exa</span>
            <span className="logo__mentor">Mentor</span>
          </span>
          <nav className="footer__nav" aria-label="Footer">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="footer__legal">© 2027 ExaMentor · {SITE_HOST}</p>
      </div>
    </footer>
  );
}
