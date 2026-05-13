import { SKILLS } from "../constants";
import { useIntersect } from "../hooks/useIntersect";
import { Reveal } from "./Reveal";
import { SkillCard } from "./SkillCard";

export function Skills() {
  const [skillsRef, skillsVisible] = useIntersect();

  return (
    <section id="skills" className="section">
      <Reveal>
        <div className="section-label">Skills</div>
        <h2 className="section-title">Tech Stack</h2>
      </Reveal>
      <div ref={skillsRef} className="skills-grid">
        {SKILLS.map((skill, i) => (
          <Reveal key={skill.name} delay={i * 0.08}>
            <SkillCard skill={skill} animate={skillsVisible} />
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <div className="cert-card">
          <div>
            <div className="cert-label">Certification</div>
            <div className="cert-title">Getting Started with Cisco Packet Tracer</div>
          </div>
          <div className="cert-meta">
            <div>Cisco Networking Academy</div>
            <div>2024</div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
