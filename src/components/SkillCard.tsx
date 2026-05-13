interface SkillCardProps {
  skill: {
    name: string;
    desc: string;
    level: number;
  };
  animate: boolean;
}

export function SkillCard({ skill, animate }: SkillCardProps) {
  return (
    <div className="skill-card">
      <div className="skill-name">{skill.name}</div>
      <div className="skill-desc">{skill.desc}</div>
      <div className="bar-bg">
        <div className="bar-fill" style={{ width: animate ? `${skill.level}%` : "0%" }} />
      </div>
    </div>
  );
}
