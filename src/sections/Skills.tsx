import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import './Skills.css';

export const Skills: React.FC = () => {
  const primary = SKILL_CATEGORIES.filter((category) => category.groups);
  const supporting = SKILL_CATEGORIES.filter((category) => !category.groups);

  return (
    <section className="section skills-editorial" id="skills" aria-label="Technical Skills">
      <div className="container">
        <span className="section-meta-tag">Skills</span>
        <h2 className="section-headline">Technical Skills</h2>
        <p className="section-lead">
          The tools I use to build AI systems and the backends that support them.
        </p>

        {primary.map((category) => (
          <div key={category.title} className="skills-primary">
            <h3 className="skills-primary-title">{category.title}</h3>
            <dl className="skills-primary-groups">
              {category.groups?.map((group) => (
                <div key={group.label}>
                  <dt>{group.label}</dt>
                  <dd>{group.skills.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}

        <dl className="skills-supporting">
          {supporting.map((category) => (
            <div key={category.title}>
              <dt>{category.title}</dt>
              <dd>{category.skills.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
