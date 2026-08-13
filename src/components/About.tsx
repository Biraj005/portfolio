import SectionHeading from './SectionHeading';
import { education, personalInfo } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="Education & Background"
          description="Computer Science student passionate about full-stack development and competitive programming."
        />

        <div className="about__grid">
          <div className="card about__card">
            <p className="about__text">
              I&apos;m {personalInfo.name}, a {personalInfo.title.toLowerCase()} specializing in
              building robust, scalable web applications. I enjoy working across the stack — from
              crafting responsive frontends with React to designing secure backends with Node.js,
              NestJS, and Spring Boot.
            </p>
            <p className="about__text">
              With 1800+ algorithmic problems solved and top-tier competitive programming ratings,
              I bring strong problem-solving skills to every project I build.
            </p>
          </div>

          <div className="card education-card">
            <div className="education-card__header">
              <h3>{education.institution}</h3>
              <span className="education-card__location">{education.location}</span>
            </div>
            <p className="education-card__degree">{education.degree}</p>
            <div className="education-card__meta">
              <span>CGPA: {education.cgpa}</span>
              <span>{education.period}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
