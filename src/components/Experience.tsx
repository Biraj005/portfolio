import SectionHeading from './SectionHeading';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Work"
          description="Hands-on full-stack development experience building production-ready systems."
        />

        <div className="card experience-card">
          <h3 className="experience-card__role">{experience.role}</h3>
          <ul className="experience-card__list">
            {experience.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
