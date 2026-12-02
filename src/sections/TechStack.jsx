import skillGroups from "../data/skills.js";
import skillIcons, { DefaultSkillIcon } from "../data/skillIcons.js";
import { RevealBlock, RevealText } from "../components/RevealText.jsx";
import "./TechStack.css";

const badges = ["Build", "Scale", "Ship", "Polish"];
const allSkills = skillGroups.flatMap((g) => g.items);

export default function TechStack() {
  return (
    <section id="stack" className="section">
      <div className="wrap">
        <p className="eyebrow">Tech_Stack</p>
        <RevealText>
          <h2 className="section-title" data-cursor="text">
            My Tech Stack
          </h2>
        </RevealText>

        <div className="stack-badges">
          {badges.map((b, idx) => (
            <RevealBlock key={b} delay={idx * 0.05}>
              <div className="stack-badge">{b}</div>
            </RevealBlock>
          ))}
        </div>

        <div className="stack-orbit-wrap" aria-hidden="true">
          <div className="stack-orbit-track">
            {[...allSkills, ...allSkills].map((item, idx) => {
              const Icon = skillIcons[item] || DefaultSkillIcon;
              return (
                <span className="stack-orbit-pill" key={`${item}-${idx}`}>
                  <Icon className="stack-chip-icon" />
                  {item}
                </span>
              );
            })}
          </div>
        </div>

        <div className="stack-groups">
          {skillGroups.map((group, idx) => (
            <RevealBlock key={group.category} delay={idx * 0.05}>
              <div className="stack-group">
                <div className="stack-group-title">{group.category}</div>
                <div className="stack-chips">
                  {group.items.map((item) => {
                    const Icon = skillIcons[item] || DefaultSkillIcon;
                    return (
                      <span className="stack-chip" key={item}>
                        <Icon className="stack-chip-icon" />
                        {item}
                      </span>
                    );
                  })}
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
