import profileImage from "../assets/profile.jpg";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about">
      <div className="hero-badge">
        <span className="badge-dot" />
        Available for opportunities
      </div>

      <div className="hero-grid">
        <div className="hero-photo">
          <img src={profileImage} alt="Greiniel Amodente" />
        </div>

        <div className="hero-copy">
          <h1 className="hero-name">
            Greiniel M.<br /><span className="blue">Amodente</span>
          </h1>
          <p className="hero-role">Web Developer & IT Student</p>
          <p className="hero-bio">
            Third-year Information Technology student at Lyceum of the Philippines University – Cavite,
            passionate about web development and graphic design. I build responsive, visually engaging
            web apps and continuously grow my skills in both design and engineering.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn-primary">View Projects</a>
            <a href="#contact" className="btn-secondary">Get in Touch</a>
          </div>
        </div>
      </div>

      <div className="meta-row">
        {[
          { label: "Location", value: "Amadeo, Cavite" },
          { label: "School", value: "LPU – Cavite" },
          { label: "Year", value: "3rd Year" },
          { label: "Focus", value: "Web Development" },
        ].map((m) => (
          <div key={m.label}>
            <div className="meta-label">{m.label}</div>
            <div className="meta-value">{m.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
