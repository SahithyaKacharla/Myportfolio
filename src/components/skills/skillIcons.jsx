import React from 'react';
import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiVite,
  SiFlask,
  SiSqlite,
  SiGit,
  SiGithub,
  SiPandas,
  SiNumpy,
  SiJupyter,
  SiStreamlit,
  SiGooglegemini,
  SiDocker,
  SiLinux,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import {
  Database,
  Globe,
  Workflow,
  Boxes,
  Lightbulb,
  Layers,
  Sparkles,
  Bot,
  BrainCircuit,
  Code2,
  Layout,
  Server,
  Cpu,
  Wrench,
} from 'lucide-react';

const SKILL_ICON_MAP = {
  Python: SiPython,
  'C++': SiCplusplus,
  JavaScript: SiJavascript,
  SQL: Database,
  HTML5: SiHtml5,
  CSS3: SiCss,
  'React.js': SiReact,
  Vite: SiVite,
  Flask: SiFlask,
  SQLite: SiSqlite,
  'REST APIs': Globe,
  'Data Structures & Algorithms': Workflow,
  OOP: Boxes,
  'Problem Solving': Lightbulb,
  DBMS: Layers,
  Git: SiGit,
  GitHub: SiGithub,
  'VS Code': VscVscode,
  Pandas: SiPandas,
  NumPy: SiNumpy,
  Jupyter: SiJupyter,
  Streamlit: SiStreamlit,
  'Gemini API': SiGooglegemini,
  'Generative AI': Sparkles,
  'Large Language Models (LLMs)': Bot,
  'AI Engineering': BrainCircuit,
  Docker: SiDocker,
  Linux: SiLinux,
};

const CATEGORY_ICON_MAP = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  'cs-core': Cpu,
  workflow: Wrench,
  'data-ai': BrainCircuit,
};

/**
 * Renders a crisp 15px monochrome icon for each skill or active exploration topic.
 */
export function SkillPillIcon({ name, size = 15, className = 'skills-pill-icon' }) {
  const Icon = SKILL_ICON_MAP[name] || Code2;
  return (
    <span className={className} aria-hidden="true">
      <Icon size={size} />
    </span>
  );
}

/**
 * Renders a 20px Lucide category icon inside the bento card top-right badge.
 */
export function CategoryHeaderIcon({ iconKey, size = 20 }) {
  const Icon = CATEGORY_ICON_MAP[iconKey] || Code2;
  return <Icon size={size} aria-hidden="true" />;
}
