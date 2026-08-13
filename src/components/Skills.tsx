import SectionHeading from './SectionHeading';
import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies I Work With"
          description="A toolkit spanning languages, frameworks, databases, and developer tools."
        />

        <div className="skills__grid">
          {skills.map((group) => (
            <div key={group.category} className="card skill-card">
              <h3 className="skill-card__title">{group.category}</h3>
              <div className="skill-card__tags">
                {group.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
