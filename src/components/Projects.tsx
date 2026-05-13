import { PROJECTS } from "../constants";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section id="projects" className="section">
      <Reveal>
        <div className="section-label">Projects</div>
        <h2 className="section-title">Selected Work</h2>
      </Reveal>
      {PROJECTS.map((p, i) => (
        <Reveal key={p.name} delay={i * 0.1}>
          <div className="project-card">
            <div className="project-num">0{i + 1}</div>
            <div>
              <div className="project-name">{p.name}</div>
              <p className="project-desc">{p.desc}</p>
              <div className="stack-list">
                {p.stack.map((s) => <span key={s} className="stack-tag">{s}</span>)}
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
