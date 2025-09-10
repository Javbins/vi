// src/components/Footer.jsx
import { FiLinkedin, FiTwitter, FiMail } from "react-icons/fi";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="logo" href="#">
            <span className="logo-mark">A</span> Astariqa
          </a>
          <p className="footer-copy">
            We design, build, and scale digital products. Strategy, design, engineering—focused on outcomes.
          </p>
          <div className="footer-socials">
            <a href="#" aria-label="LinkedIn" className="foot-social"><FiLinkedin /></a>
            <a href="#" aria-label="Twitter" className="foot-social"><FiTwitter /></a>
            <a href="mailto:hello@astariqa.com" aria-label="Email" className="foot-social"><FiMail /></a>
          </div>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <div>
            <h4>Company</h4>
            <a href="#about">About</a>
            <a href="#clients">Clients</a>
            <a href="#work">Work</a>
          </div>
          <div>
            <h4>Services</h4>
            <a href="#services">Product & UX</a>
            <a href="#services">Web Engineering</a>
            <a href="#services">Growth & SEO</a>
          </div>
          <div>
            <h4>Connect</h4>
            <a href="#contact">Contact</a>
            <a href="#book">Book a call</a>
            <a href="#">Privacy</a>
          </div>
        </nav>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-inner">
          <small>© {year} Astariqa. All rights reserved.</small>
          <a href="#home" className="back-top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}