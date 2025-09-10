// src/sections/Contact.jsx
import SectionHeader from "../components/SectionHeader.jsx";
import Button from "../components/Button.jsx";
import { FiMail, FiMapPin, FiClock } from "react-icons/fi";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <SectionHeader
        pretitle="Let's talk"
        title="Book a call or send a message"
        subtitle="Tell us about your goals and constraints. We’ll reply within one business day with next steps."
      />
      <div className="container contact-wrap reveal" id="book">
        <div className="contact-card">
          <h3>Book a call</h3>
          <p className="subtle">Prefer live chat? Grab a slot that works for you.</p>
          <Button href="https://calendly.com/" target="_blank" rel="noreferrer">Open Calendly</Button>

          <div className="contact-meta">
            <div><FiClock /> 30–45 minutes</div>
            <div><FiMapPin /> Remote/Zoom</div>
          </div>

          <div className="contact-divider" role="separator" />
          <h4>Or email us</h4>
          <a className="email-link" href="mailto:hello@astariqa.com"><FiMail /> hello@astariqa.com</a>
        </div>

        <form
          className="form-card"
          action="https://formspree.io/f/yourFormId"  /* Replace with your Formspree id */
          method="POST"
          onSubmit={(e) => {
            // Remove this if using Formspree. It is just a safe placeholder.
            if (e.target.action.includes("yourFormId")) {
              e.preventDefault();
              alert("Form submitted (demo). Wire this to your backend or Formspree.");
            }
          }}
        >
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" required placeholder="Jane Doe" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required placeholder="jane@company.com" />
            </div>
            <div className="form-group full">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" type="text" placeholder="Acme Inc." />
            </div>
            <div className="form-group full">
              <label htmlFor="message">Project details</label>
              <textarea id="message" name="message" rows="5" placeholder="What are you building and when do you want to launch?"></textarea>
            </div>
          </div>

          <div className="form-actions">
            <Button as="button" type="submit">Send message</Button>
            <span className="muted-inline">Response within 1 business day</span>
          </div>
        </form>
      </div>
    </section>
  );
}