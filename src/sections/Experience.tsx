import React from 'react';
import { EXPERIENCES } from '../data/portfolioData';
import './Experience.css';

export const Experience: React.FC = () => {
  return (
    <section className="section experience-editorial" id="experience" aria-label="Work Experience">
      <div className="container">
        <span className="section-meta-tag">Experience</span>
        <h2 className="section-headline">Internships across AI, backend, and product engineering.</h2>
        <p className="section-lead">
          Three internships covering AI-assisted tooling, computer vision, API design, data migrations, permissions, and real-time updates.
        </p>

        <ol className="editorial-timeline">
          {EXPERIENCES.map((exp) => (
            <li key={exp.id} className="timeline-row">
              <div className="timeline-date-col">
                <span className="timeline-period font-mono">{exp.period}</span>
                <p className="timeline-highlight">
                  <strong>{exp.highlight.value}</strong> <span>{exp.highlight.label}</span>
                </p>
              </div>

              <div className="timeline-content-col">
                <h3 className="timeline-company">{exp.company}</h3>
                <p className="timeline-role">{exp.role}</p>
                <p className="timeline-loc">{exp.context}</p>

                <ul className="timeline-bullets">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="timeline-bullet-item">
                      {bullet}
                    </li>
                  ))}
                </ul>

                <p className="timeline-tech font-mono">{exp.technologies.join(' · ')}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
