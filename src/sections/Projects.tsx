import React from 'react';
import { PROJECTS, type Project } from '../data/portfolioData';
import { GithubIcon } from '../components/SocialIcons';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import './Projects.css';

const projectById = (id: Project['id']) => PROJECTS.find((project) => project.id === id)!;

const ProjectActions: React.FC<{ project: Project }> = ({ project }) => (
  <div className="project-actions">
    {project.liveUrl && (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="project-link"
        aria-label={`Open live deployment for ${project.title}`}
      >
        <ExternalLink size={15} aria-hidden="true" />
        <span>Live</span>
      </a>
    )}
    {project.githubUrl && (
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="project-link"
        aria-label={`View source code for ${project.title}`}
      >
        <GithubIcon size={15} />
        <span>Code</span>
        <ArrowUpRight size={13} aria-hidden="true" />
      </a>
    )}
  </div>
);

const TechList: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="project-tech-list" aria-label="Technology stack">
    {items.map((item) => (
      <span key={item} className="tech-tag">
        {item}
      </span>
    ))}
  </div>
);

const ProjectBullets: React.FC<{ bullets: string[] }> = ({ bullets }) => (
  <ul className="project-bullets">
    {bullets.map((bullet) => (
      <li key={bullet}>{bullet}</li>
    ))}
  </ul>
);

const Evidence: React.FC<{ project: Project }> = ({ project }) => (
  <div className="project-evidence-grid">
    <div>
      <span className="evidence-label">Problem</span>
      <p>{project.problem}</p>
    </div>
    <div>
      <span className="evidence-label">Implementation</span>
      <p>{project.implementation}</p>
    </div>
  </div>
);

const ProjectCard: React.FC<{ project: Project; className: string; children: React.ReactNode }> = ({
  project,
  className,
  children,
}) => (
  <article className={`project-card ${className}`}>
    <span className="project-eyebrow">{project.eyebrow}</span>
    <h3>{project.title}</h3>
    {children}
    <div className="project-foot">
      <TechList items={project.technologies} />
      <ProjectActions project={project} />
    </div>
  </article>
);

const FALCON_STATS = [
  ['6', 'fit dimensions: skills, career path, growth, market, preferences, qualifications'],
  ['0', 'LLM calls in eligibility, coverage checks, or scoring'],
  ['240+', 'automated backend tests'],
];

// Mirrors the node order of JobFalcon's compiled LangGraph StateGraph
const FALCON_STAGES = [
  {
    id: 'plan',
    label: 'Plan',
    nodes: [['Supervisor', 'Loads the profile, checks source health, maps target roles']],
  },
  {
    id: 'loop',
    label: 'Search loop',
    nodes: [
      ['Discovery', 'Queries web, ATS, and MCP job sources'],
      ['Evaluation', 'Removes near-duplicates, applies eligibility rules'],
      ['Market', 'Summarizes the market for the target roles'],
      ['Coverage', 'Checks eligible matches against the goal'],
    ],
  },
  {
    id: 'rank',
    label: 'Rank',
    nodes: [
      ['Ranking', 'Scores each match on six dimensions'],
      ['Finalizing', 'Saves the results and closes the run'],
    ],
  },
];

const JobFalconVisual: React.FC = () => (
  <figure className="falcon-visual">
    <div className="falcon-graph">
      {FALCON_STAGES.map(({ id, label, nodes }) => (
        <div key={id} className={`falcon-stage falcon-${id}`}>
          <h4>{label}</h4>
          <ol>
            {nodes.map(([name, detail]) => (
              <li key={name} className="falcon-node">
                <strong>{name}</strong>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
          {id === 'loop' && (
            <p className="falcon-return">
              <span>Gaps left and budget remaining: adapt the query, search again</span>
            </p>
          )}
        </div>
      ))}
    </div>
    <figcaption>
      Each run is capped at 6 passes locally or 3 when hosted, with limits on tool calls and time. Progress streams to the interface over SSE.
    </figcaption>
  </figure>
);

const Flagship: React.FC<{ project: Project }> = ({ project }) => {
  const [name, subtitle] = project.title.split(' - ');

  return (
    <article className="project-card project-flagship">
      <header className="flagship-head">
        <div>
          <span className="project-eyebrow">{project.eyebrow}</span>
          <h3>
            {name} <span>{subtitle}</span>
          </h3>
          <p className="project-description large">{project.description}</p>
        </div>
        <div className="flagship-actions">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <ExternalLink size={16} aria-hidden="true" />
              <span>Open Live App</span>
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn ${project.liveUrl ? 'btn-outline' : 'btn-primary'}`}
          >
            <GithubIcon size={16} />
            <span>View Code</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </header>

      <JobFalconVisual />

      <ul className="flagship-stats">
        {FALCON_STATS.map(([value, label]) => (
          <li key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </li>
        ))}
      </ul>

      <div className="flagship-details">
        <div>
          <span className="evidence-label">Problem</span>
          <p>{project.problem}</p>
        </div>
        <div>
          <span className="evidence-label">Implementation</span>
          <ProjectBullets bullets={project.bullets.slice(0, 3)} />
        </div>
      </div>

      <TechList items={project.technologies} />
    </article>
  );
};

const RequirementVisual: React.FC = () => (
  <div className="project-visual requirement-visual" aria-label="Requirement analyzer architecture">
    <div className="visual-column visual-source">
      <span className="visual-kicker font-mono">Client Spec</span>
      <p>vague scope, contradictions, missing constraints</p>
    </div>
    <div className="visual-column visual-schema">
      <span className="visual-kicker font-mono">Validated Schema</span>
      <div className="schema-row"><span>actors</span><strong>required</strong></div>
      <div className="schema-row"><span>features</span><strong>typed</strong></div>
      <div className="schema-row"><span>risks</span><strong>flagged</strong></div>
    </div>
    <div className="visual-column visual-decision">
      <span className="visual-kicker font-mono">Decision Gate</span>
      <div className="decision-stack font-mono">
        <span>TAKE</span>
        <span>REVIEW</span>
        <span>DECLINE</span>
      </div>
    </div>
  </div>
);

const AlumniVisual: React.FC = () => (
  <div className="project-visual alumni-visual" aria-label="AlumniConn tenancy and recommendation flow">
    <div className="tenant-lane">
      <span>Tenant A</span>
      <span>Student</span>
      <span>Alumni</span>
    </div>
    <div className="tenant-lane muted">
      <span>Tenant B</span>
      <span>Admin</span>
      <span>Mentor</span>
    </div>
    <div className="recommendation-band font-mono">
      <span>384d embeddings</span>
      <span>pgvector similarity</span>
      <span>ranking heuristics</span>
    </div>
    <div className="socket-line font-mono">
      <span className="socket-dot" />
      WebSocket messaging + presence
    </div>
  </div>
);

const RepoMindVisual: React.FC = () => (
  <div className="project-visual repomind-visual" aria-label="RepoMind repository intelligence layers">
    {['Repository', 'Tree-sitter CST', 'pgvector embeddings', 'Gemini reasoning', 'CI checks'].map((layer, index) => (
      <div key={layer} className="repo-layer">
        <span className="font-mono">{String(index + 1).padStart(2, '0')}</span>
        <strong>{layer}</strong>
      </div>
    ))}
  </div>
);

const TriageVisual: React.FC = () => (
  <div className="project-visual triage-visual" aria-label="Ticket triage deterministic gates">
    {[
      ['Normalize', 'language + ticket shape'],
      ['Extract', 'IDs, account state, VIP checks'],
      ['Scan', 'legal-risk terms before LLM'],
      ['Review', 'editable AI draft'],
    ].map(([label, detail]) => (
      <div key={label} className="triage-gate">
        <span className="font-mono">{label}</span>
        <p>{detail}</p>
      </div>
    ))}
  </div>
);

export const Projects: React.FC = () => {
  const jobFalcon = projectById('jobfalcon');
  const reqAnalyzer = projectById('requirement-analyzer');
  const alumniConn = projectById('alumniconn');
  const repoMind = projectById('repomind');
  const ticketTriage = projectById('ticket-triage');

  return (
    <section className="section projects-editorial" id="projects" aria-label="Projects">
      <div className="container">
        <div className="projects-head">
          <span className="section-meta-tag">Featured Work</span>
          <h2 className="section-headline">Projects designed around constraints, not decoration.</h2>
          <p className="section-lead">
            The strongest projects here show the same pattern from different angles: deterministic gates, explicit data boundaries, and LLMs used for the parts that benefit from language reasoning.
          </p>
        </div>

        <div className="project-bento">
          <Flagship project={jobFalcon} />

          <ProjectCard project={reqAnalyzer} className="project-featured">
            <p className="project-description large">{reqAnalyzer.description}</p>
            <RequirementVisual />
            <Evidence project={reqAnalyzer} />
            <ProjectBullets bullets={reqAnalyzer.bullets} />
          </ProjectCard>

          <ProjectCard project={alumniConn} className="project-alumni">
            <p className="project-description">{alumniConn.description}</p>
            <AlumniVisual />
            <ProjectBullets bullets={alumniConn.bullets.slice(0, 3)} />
          </ProjectCard>

          <ProjectCard project={repoMind} className="project-secondary">
            <p className="project-description">{repoMind.description}</p>
            <RepoMindVisual />
            <p className="project-implementation">{repoMind.implementation}</p>
          </ProjectCard>

          <ProjectCard project={ticketTriage} className="project-secondary">
            <p className="project-description">{ticketTriage.description}</p>
            <TriageVisual />
            <p className="project-implementation">{ticketTriage.implementation}</p>
          </ProjectCard>
        </div>
      </div>
    </section>
  );
};
