import React from 'react';

export interface MarginaliaPortfolioProps {
  name?: string;
  role?: string;
  year?: string;
  location?: string;
  title?: string;
  docLabel?: string;
  portrait?: string;
  traits?: string[];
  greeting?: string;
  bio?: string;
  educationIntro?: string;
  education?: Array<{ title: string; place: string; period: string; circled?: boolean }>;
  cvUrl?: string;
  cvNote?: string;
  languages?: Array<{ name: string; level: string; value: number }>;
  tools?: Array<{ name: string; mark: string; bg: string; fg: string; note: string }>;
  toolNote?: string;
  skillsIntro?: string;
  skills?: string[];
  books?: Array<{ title: string; color: string }>;
  booksNote?: string;
  projectsNote?: string;
  projects?: Array<{
    name: string;
    tagline?: string;
    kind?: string;
    year?: string;
    summary?: string;
    challenge?: string;
    note?: string;
    stats?: Array<{ value: number; decimals?: number; suffix?: string; label: string }>;
    images?: string[];
    screens?: string[];
    accent?: string;
    tag?: string;
    url?: string;
    href?: string;
  }>;
  facts?: Array<{ doodle: string; text: string }>;
  factsNote?: string;
  thanks?: string;
  email?: string;
  links?: Array<{ label: string; href: string }>;
  letter?: string;
  sections?: string[];
  colors?: {
    paper?: string;
    night?: string;
    ink?: string;
    pen?: string;
  };
  fonts?: {
    display?: string;
    hand?: string;
    body?: string;
    href?: string;
  };
  inkTrail?: boolean;
  height?: string;
  className?: string;
}

declare const MarginaliaPortfolio: React.FC<MarginaliaPortfolioProps>;
export default MarginaliaPortfolio;
export { MarginaliaPortfolio };

