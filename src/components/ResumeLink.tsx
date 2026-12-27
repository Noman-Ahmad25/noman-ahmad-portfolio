import React from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ResumeLinkProps {
  className?: string;
  iconSize?: number;
  onClick?: () => void;
  children?: React.ReactNode;
}

/** Opens the resume PDF in a new tab. Every resume link on the site uses this. */
export const ResumeLink: React.FC<ResumeLinkProps> = ({
  className,
  iconSize = 15,
  onClick,
  children = 'View Resume',
}) => (
  <a
    href={PERSONAL_INFO.resumeFile}
    target="_blank"
    rel="noopener noreferrer"
    type="application/pdf"
    className={className}
    onClick={onClick}
  >
    <FileText size={iconSize} aria-hidden="true" />
    <span>{children}</span>
    <span className="visually-hidden"> (PDF, opens in a new tab)</span>
    <ExternalLink size={iconSize - 2} aria-hidden="true" />
  </a>
);
