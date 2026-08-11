import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="footer-byline">by Mabui Find</p>
        </div>
        <nav aria-label="Footer navigation" className="footer-links">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-of-service">Terms of Service</Link>
        </nav>
        <div className="footer-contact">
          <span>Contact</span>
          <a href="mailto:yugo.k@mabuifind.com">yugo.k@mabuifind.com</a>
        </div>
      </div>
      <div className="container copyright">© 2026 Mabui Find</div>
    </footer>
  );
}
