import { Award, Trophy } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { achievements, extracurricular } from '../data/portfolio';

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements">
      <div className="container">
        <SectionHeading
          eyebrow="Achievements"
          title="Competitive Programming & More"
          description="Consistent performance across LeetCode, Codeforces, and campus activities."
        />

        <div className="achievements__grid">
          <div className="achievements__column">
            <h3 className="achievements__column-title">
              <Trophy size={20} />
              Competitive Programming
            </h3>
            <div className="achievements__list">
              {achievements.map((item) => (
                <div key={item.title + item.detail} className="card achievement-card">
                  <h4>{item.title}</h4>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="achievements__column">
            <h3 className="achievements__column-title">
              <Award size={20} />
              Extra-Curricular
            </h3>
            <div className="achievements__list">
              {extracurricular.map((item) => (
                <div key={item.title} className="card achievement-card">
                  <h4>{item.title}</h4>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
