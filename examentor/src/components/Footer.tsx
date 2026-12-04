import { SITE_HOST } from "../config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© 2027 ExaMentor · {SITE_HOST}</p>
      </div>
    </footer>
  );
}
