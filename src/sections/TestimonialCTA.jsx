// src/sections/TestimonialCTA.jsx
import Button from "../components/Button.jsx";
import { FiCheckCircle } from "react-icons/fi";

export default function TestimonialCTA() {
  return (
    <section className="section" id="testimonial">
      <div className="container">
        <figure className="testimonial-card reveal">
          <blockquote className="testimonial-quote">
            Working with Astariqa was an absolute <mark>game‑changer for our business</mark>. 
            Their flexible approach and attention to detail helped us streamline our processes 
            and <mark>deliver results faster</mark> than we anticipated.
          </blockquote>

          <figcaption className="testimonial-author">
            <img
              className="avatar"
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop"
              alt="Emily Johnson"
            />
            <div>
              <strong>Emily Johnson</strong>
              <div className="muted-line">Lead Product Manager at NextGen Innovators</div>
            </div>
          </figcaption>

          <ul className="testimonial-points" aria-label="Key outcomes">
            <li><FiCheckCircle /> +38% conversions</li>
            <li><FiCheckCircle /> Launch in 10 weeks</li>
            <li><FiCheckCircle /> <abbr title="Core Web Vitals">CWV</abbr> passed</li>
          </ul>

          <div className="center" style={{ marginTop: 18 }}>
            <Button href="#book">Book a call</Button>
            <span style={{ display: "inline-block", width: 12 }} />
            <Button variant="outline" href="#work">View our work</Button>
          </div>
        </figure>
      </div>
    </section>
  );
}