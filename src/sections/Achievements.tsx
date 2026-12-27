import React from 'react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { GithubIcon } from '../components/SocialIcons';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import './Achievements.css';

export const Achievements: React.FC = () => {
  return (
    <section className="section achievements-editorial" id="achievements" aria-label="Achievements">
      <div className="container">
        <span className="section-meta-tag">Achievements</span>
        <h2 className="section-headline">Challenges and certifications.</h2>
        <p className="section-lead">
          A national AI challenge entry and supporting coursework.
        </p>

        <div className="achievements-compact-list">
          {ACHIEVEMENTS.map((item) => (
            <div key={item.id} className="achievement-row">
              <div className="ach-left-col">
                <h3 className="ach-title">{item.title}</h3>
                <div className="ach-meta-info font-mono text-xs">
                  <span className="ach-issuer">{item.issuerOrScope}</span>
                  {item.date && (
                    <span className="ach-date">{item.date}</span>
                  )}
                </div>
              </div>

              <div className="ach-right-col">
                <p className="ach-desc">{item.description}</p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ach-link font-mono text-xs"
                    aria-label={`View repository for ${item.title}`}
                  >
                    <GithubIcon size={14} />
                    <span>Source</span>
                    <ArrowUpRight size={12} />
                  </a>
                )}
                {item.demoLink && (
                  <a
                    href={item.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ach-link ach-link-demo font-mono text-xs"
                    aria-label={`Open live demo for ${item.title}`}
                  >
                    <ExternalLink size={14} />
                    <span>Demo</span>
                    <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
