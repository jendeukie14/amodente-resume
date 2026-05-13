import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="contact-section">
      <Reveal>
        <div className="section-label">Contact</div>
        <h2 className="section-title">Get in Touch</h2>
        <p className="contact-intro">
          Open to new opportunities, collaborations, or a conversation about tech.
          Reach out through any of the channels below.
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="contact-grid">
          <a href="mailto:greiniel.amodente@gmail.com" className="contact-item">
            <div className="contact-item-label">Email</div>
            <div className="contact-item-value">greiniel.amodente@gmail.com</div>
          </a>
          <a href="tel:+639950985363" className="contact-item">
            <div className="contact-item-label">Phone</div>
            <div className="contact-item-value">0995 098 5363</div>
          </a>
          <div className="contact-item">
            <div className="contact-item-label">Location</div>
            <div className="contact-item-value">Amadeo, Cavite, Philippines</div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
