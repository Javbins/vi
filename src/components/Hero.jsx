// src/components/Hero.jsx
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className="container">
        <div className={styles['hero-grid']}>
          {/* Left Column: Content */}
          <div className={styles.content}>
            <h1 className={styles.headline}>
              We design, build, and
              <span className={styles.highlight}> scale digital products</span>.
            </h1>
            <p className={styles.subheadline}>
              Strategy, design, engineering—focused on outcomes. From new digital projects to process
              optimization and support, we partner with businesses to deliver impactful results.
            </p>
            <div className={styles.actions}>
              <a href="#contact" className={styles['cta-primary']}>
                Start your project &rarr;
              </a>
              <a href="#work" className={styles['cta-secondary']}>
                See our work
              </a>
            </div>
          </div>

          {/* Right Column: Visual */}
          <div className={styles.visual}>
            {/* Placeholder for an image, illustration, or Lottie animation */}
            <div className={styles.placeholder} aria-hidden="true">
              {/* You would replace this with an <img /> or other component */}
            </div>
            {/* Trust Signal / Client Logos could go here */}
          </div>
        </div>

        {/* Scroll Indicator (Optional) */}
        <div className={styles['scroll-indicator']}>
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}