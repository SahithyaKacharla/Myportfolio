/**
 * Skills Page Data (03. Skills)
 * Verified skills and engineering domains aligned with resumeData.js.
 */

export const skillsHeroData = {
  sectionLabel: '01 / MY EXPERTISE',
  headingLines: ['Things I know.', "Things I'm building."],
  subtitle:
    'A structured collection of languages, frameworks, and foundational concepts I use to turn ideas into reliable software.',
};

export const technicalArsenalData = {
  sectionLabel: '02 / TECHNICAL ARSENAL',
  heading: 'Core tools and engineering foundations.',
  categories: [
    {
      id: 'arsenal-languages',
      iconKey: 'languages',
      kicker: '01 // LANGUAGES',
      title: 'Programming Languages',
      description: 'Writing clean, efficient logic across systems and web.',
      skills: ['Python', 'C++', 'JavaScript', 'SQL'],
      gridSpan: 'span-4',
    },
    {
      id: 'arsenal-frontend',
      iconKey: 'frontend',
      kicker: '02 // FRONTEND',
      title: 'Frontend Development',
      description: 'Crafting responsive, interactive, and accessible interfaces.',
      skills: ['HTML5', 'CSS3', 'React.js', 'Vite'],
      gridSpan: 'span-4',
    },
    {
      id: 'arsenal-backend',
      iconKey: 'backend',
      kicker: '03 // BACKEND',
      title: 'Backend Development',
      description: 'Designing lightweight APIs and structured data persistence.',
      skills: ['Flask', 'SQLite', 'REST APIs'],
      gridSpan: 'span-4',
    },
    {
      id: 'arsenal-cscore',
      iconKey: 'cs-core',
      kicker: '04 // CS CORE',
      title: 'Computer Science Fundamentals',
      description: 'Applying algorithmic rigor and structured software design.',
      skills: ['Data Structures & Algorithms', 'OOP', 'Problem Solving', 'DBMS'],
      gridSpan: 'span-4',
    },
    {
      id: 'arsenal-workflow',
      iconKey: 'workflow',
      kicker: '05 // WORKFLOW',
      title: 'Tools & Technologies',
      description: 'Streamlining version control, debugging, and daily shipping.',
      skills: ['Git', 'GitHub', 'VS Code'],
      gridSpan: 'span-4',
    },
    {
      id: 'arsenal-data-ai',
      iconKey: 'data-ai',
      kicker: '06 // DATA & AI',
      title: 'Data Science & AI',
      description: 'Building intelligent workflows, data pipelines, and interactive ML apps.',
      skills: ['Pandas', 'NumPy', 'Jupyter', 'Streamlit', 'Gemini API'],
      gridSpan: 'span-4',
    },
  ],
};

/**
 * Verified mapping between skill pills and repositories in projectsData.js
 * Used both for hover proof-of-work tooltips and filtering #projects.
 */
export const skillProjectUsageMap = {
  Python: [
    'ClosetChaos AI',
    'Bangalore Pincode Explorer',
    'Interactive Study Assistant',
    'PyBattleX',
    'Puzzle Arena',
    'Question Generator',
  ],
  'C++': ['Student Queue System'],
  JavaScript: [
    'ClosetChaos AI',
    'Food Ordering App',
    'Fusion Services Website',
    'Bangalore Pincode Explorer',
    'PageTurn Library',
    'Backend Development Labs',
    'SumMaster (MathSprint)',
  ],
  SQL: ['Bangalore Pincode Explorer', 'PageTurn Library', 'Backend Development Labs', 'Puzzle Arena'],
  HTML5: ['Fusion Services Website', 'Food Ordering App', 'Bangalore Pincode Explorer', 'ClosetChaos AI', 'SumMaster (MathSprint)'],
  CSS3: ['Fusion Services Website', 'Food Ordering App', 'Bangalore Pincode Explorer', 'ClosetChaos AI', 'SumMaster (MathSprint)'],
  'React.js': ['ClosetChaos AI', 'Food Ordering App'],
  Vite: ['ClosetChaos AI', 'Food Ordering App'],
  Flask: ['Bangalore Pincode Explorer'],
  SQLite: ['Bangalore Pincode Explorer', 'PageTurn Library', 'Backend Development Labs', 'Puzzle Arena'],
  'REST APIs': ['ClosetChaos AI', 'Bangalore Pincode Explorer', 'PageTurn Library', 'Backend Development Labs'],
  'Data Structures & Algorithms': ['PyBattleX', 'Student Queue System'],
  OOP: ['PyBattleX'],
  'Problem Solving': ['Bangalore Pincode Explorer', 'Interactive Study Assistant', 'PyBattleX', 'Puzzle Arena', 'Student Queue System'],
  DBMS: ['Bangalore Pincode Explorer', 'PageTurn Library', 'Backend Development Labs', 'Puzzle Arena'],
  Streamlit: ['Interactive Study Assistant', 'Question Generator'],
  'Gemini API': ['ClosetChaos AI', 'Interactive Study Assistant', 'Question Generator'],
  Git: ['All Featured & Lab Builds'],
  GitHub: ['All Featured & Lab Builds'],
  'VS Code': ['All Featured & Lab Builds'],
};

export function getSkillUsageTooltip(skill) {
  const matched = skillProjectUsageMap[skill];
  if (!matched || matched.length === 0) {
    return 'Explore Projects ↗';
  }
  if (matched[0] === 'All Featured & Lab Builds') {
    return 'Used across Projects ↗';
  }
  if (matched.length === 1) {
    return `Used in ${matched[0]} ↗`;
  }
  return `Used in ${matched.length} Projects ↗`;
}

export const activeExplorationData = {
  sectionLabel: '03 / CURRENTLY EXPLORING',
  heading: 'Expanding into intelligent systems & infrastructure.',
  statusLabel: 'ACTIVE PRACTICE',
  topics: [
    {
      id: 'exp-genai',
      name: 'Generative AI',
      domain: 'AI-Native Interfaces',
      detail:
        'Designing practical AI-native web experiences, streaming interactions, and intuitive model-driven workflows.',
    },
    {
      id: 'exp-llms',
      name: 'Large Language Models (LLMs)',
      domain: 'Reasoning & Context',
      detail: 'Prompt orchestration, structured outputs, and agentic workflows.',
    },
    {
      id: 'exp-aieng',
      name: 'AI Engineering',
      domain: 'Applied Systems',
      detail:
        'Integrating language models reliably into full-stack applications with clean validation and evaluation loops.',
    },
    {
      id: 'exp-docker',
      name: 'Docker',
      domain: 'Infrastructure',
      detail:
        'Containerizing backend services and multi-service dev environments for predictable deployment.',
    },
    {
      id: 'exp-linux',
      name: 'Linux',
      domain: 'Systems & CLI',
      detail:
        'Command-line tooling, environment configuration, and system fundamentals supporting open-source contributions.',
    },
  ],
};

export const beyondCodeData = {
  sectionLabel: '04 / HOW I COLLABORATE',
  heading: 'Engineering habits beyond syntax.',
  habits: [
    {
      num: '01',
      title: 'Problem Solving',
      description: 'Breaking ambiguous problems down from first principles.',
    },
    {
      num: '02',
      title: 'Creative Thinking',
      description: 'Blending visual design craft with technical execution.',
    },
    {
      num: '03',
      title: 'Team Collaboration',
      description: 'Building rapidly in hackathons and cross-functional teams.',
    },
    {
      num: '04',
      title: 'Event Management',
      description: 'Leading student initiatives and coordinating technical communities.',
    },
  ],
};
