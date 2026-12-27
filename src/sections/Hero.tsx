import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { ResumeLink } from '../components/ResumeLink';
import { ArrowDown, Mail } from 'lucide-react';
import './Hero.css';

// Which part of each system is left to the model, and which part is plain code
const RESPONSIBILITY_SPLIT = [
  { project: 'JobFalcon', model: 'Profile extraction', code: 'Eligibility and ranking' },
  { project: 'Requirement Analyzer', model: 'Requirement extraction', code: 'TAKE / REVIEW / DECLINE' },
  { project: 'AI Ticket Triage', model: 'Intent and sentiment', code: 'VIP and legal-risk checks' },
];

const PROOF_POINTS = [
  { value: '240+', label: 'automated backend tests in JobFalcon' },
  { value: '40+', label: 'FastAPI endpoints built for a pharmacy ERP' },
  { value: '75.5%', label: 'mAP from YOLO fine-tuned on 62 self-labeled images' },
];

export const Hero: React.FC = () => {
  const specialty = PERSONAL_INFO.resumeHeadline.split(' | ')[1];

  return (
    <section className="hero-editorial" id="hero" aria-label="Introduction">
      <div className="container">
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="hero-eyebrow font-mono">
              {PERSONAL_INFO.educationStatus} · {PERSONAL_INFO.location}
            </p>

            <h1 className="hero-display-name">
              <span>{PERSONAL_INFO.name}</span>{' '}
              <span className="hero-display-role">{PERSONAL_INFO.title}</span>
            </h1>
            <p className="hero-display-title">{specialty}</p>
            <p className="hero-statement">{PERSONAL_INFO.tagline}</p>

            <div className="hero-btns">
              <a href="#projects" className="btn btn-primary">
                <span>View Work</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>
              <ResumeLink className="btn btn-outline btn-resume" />
            </div>

            <div className="hero-links">
              <a href={PERSONAL_INFO.githubUrl} target="_blank" rel="noopener noreferrer">
                <GithubIcon size={16} />
                <span>GitHub</span>
              </a>
              <a href={PERSONAL_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
              </a>
              <a href={`mailto:${PERSONAL_INFO.email}`}>
                <Mail size={16} aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          <aside className="hero-signal-panel" aria-labelledby="split-title">
            <h2 id="split-title" className="signal-title">Models interpret. Code decides.</h2>
            <table className="split-table">
              <thead>
                <tr>
                  <th scope="col">Model handles</th>
                  <th scope="col">Code decides</th>
                </tr>
              </thead>
              {RESPONSIBILITY_SPLIT.map(({ project, model, code }) => (
                <tbody key={project}>
                  <tr>
                    <th scope="rowgroup" colSpan={2}>{project}</th>
                  </tr>
                  <tr>
                    <td>{model}</td>
                    <td>{code}</td>
                  </tr>
                </tbody>
              ))}
            </table>
            <p className="signal-stack font-mono">{PERSONAL_INFO.coreStack.join(' · ')}</p>
          </aside>
        </div>

        <ul className="hero-proof" aria-label="Selected measurable work">
          {PROOF_POINTS.map(({ value, label }) => (
            <li key={value}>
              <span className="proof-value">{value}</span>
              <span className="proof-label">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
