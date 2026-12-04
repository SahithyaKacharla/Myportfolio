/**
 * About Section Data
 * Structured content for the 6 storytelling blocks of the 02. About section.
 * Organized to avoid cross-section repetition while highlighting technical growth and real experience.
 */

export const aboutHeroData = {
  sectionLabel: '01 / GET TO KNOW ME',
  heading: 'A curious mind. An endless appetite for building things.',
  bio: "I'm Sahithya Kacharla — a Computer Science & AI builder drawn to how software thinks, feels, and scales. Whether I'm untangling an algorithmic puzzle, crafting crisp frontend interfaces, or experimenting with intelligent systems, I learn best by turning ideas into working products from first principles.",
  pills: [
    'AI & ML EXPLORER',
    'FULL STACK DEVELOPER',
    'CREATIVE BUILDER'
  ],
};

export const journeyData = {
  sectionLabel: '02 / MY JOURNEY',
  heading: 'From algorithmic foundations to building intelligent web products.',
  years: [
    {
      year: '2025',
      milestones: [
        {
          id: 'j-2025-1',
          tag: '01 // ALGORITHMIC FOUNDATIONS',
          title: 'Algorithmic Foundations',
          description:
            'Built structured problem-solving habits in C++ and Python, sharpening core Data Structures & Algorithms and Object-Oriented Programming principles through terminal builds like PyBattleX.'
        },
        {
          id: 'j-2025-2',
          tag: '02 // FROM LOGIC TO INTERFACES',
          title: 'From Logic to Interfaces',
          description:
            'Moved from backend logic to the browser using HTML5, CSS3, JavaScript, and React.js — designing responsive layouts, client-side routing, and interactive web applications.'
        },
        {
          id: 'j-2025-3',
          tag: '03 // EXPLORING ARTIFICIAL INTELLIGENCE',
          title: 'Exploring Artificial Intelligence',
          description:
            'Started experimenting with Generative AI workflows, LLM-powered applications, and AI decision mechanics — bridging analytical data science thinking with practical software integrations.'
        }
      ]
    },
    {
      year: '2026',
      milestones: [
        {
          id: 'j-2026-1',
          tag: '04 // BUILDING BEYOND IDEAS',
          title: 'Building Beyond Ideas',
          description:
            'Challenged engineering speed and teamwork in competitive hackathons like Hack With Hyderabad (Top 1000 of 3000 teams), technical workshops, and rapid collaborative development sprints.'
        },
        {
          id: 'j-2026-2',
          tag: '05 // SHIPPING EXPERIENCES',
          title: 'Shipping Experiences',
          description:
            'Building and deploying full-stack web solutions with Python, Flask, SQLite, React, and Vite while strengthening Git workflows, Linux fundamentals, and open-source readiness.'
        }
      ]
    }
  ]
};

export const drivesMeData = {
  sectionLabel: '03 / WHAT DRIVES ME',
  heading: 'Core mindsets that shape how I build and learn.',
  cards: [
    {
      id: 'drive-1',
      kicker: '01 // FIRST PRINCIPLES',
      title: 'Systems Over Shortcuts',
      description:
        'Breaking complex problems down to their underlying logic and data flow before writing a single line of abstraction.',
      tag: 'FOUNDATIONS',
      gridSpan: 'span-7' // Top-left asymmetric width
    },
    {
      id: 'drive-2',
      kicker: '02 // USER CRAFT',
      title: 'Intentional Interfaces',
      description:
        'Treating layout, micro-interactions, and visual hierarchy as core engineering requirements rather than afterthoughts.',
      tag: 'DESIGN CRAFT',
      gridSpan: 'span-5' // Top-right asymmetric width
    },
    {
      id: 'drive-3',
      kicker: '03 // RAPID ITERATION',
      title: 'Build to Learn',
      description:
        'Validating ideas quickly through hands-on prototypes, shipping early, and refining based on real feedback.',
      tag: 'EXECUTION',
      gridSpan: 'span-5' // Bottom-left asymmetric width
    },
    {
      id: 'drive-4',
      kicker: '04 // CONTINUOUS DEPTH',
      title: 'Curiosity-Driven Growth',
      description:
        'Connecting theoretical rigor with practical production engineering across every layer of the stack.',
      tag: 'MINDSET',
      gridSpan: 'span-7' // Bottom-right asymmetric width
    }
  ]
};

export const educationExperienceData = {
  sectionLabel: '04 / EDUCATION',
  heading: 'Academic foundations in computer science & data science.',
  education: [
    {
      id: 'edu-1',
      period: '2025 — 2029',
      institution: 'Aurora Deemed-to-be-University × NIAT',
      degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
      badge: 'B.Tech Undergrad',
      details:
        'Focusing on artificial intelligence, machine learning algorithms, data structures, and modern software engineering paradigms.'
    },
    {
      id: 'edu-2',
      period: '2025 — PRESENT',
      institution: 'IIT Madras',
      degree: 'BS in Data Science and Applications',
      badge: 'BS Degree',
      details:
        'Foundation-level coursework covering mathematics, statistical inference, algorithmic thinking, and large-scale data applications.'
    }
  ]
};

export const aboutSignoffData = {
  quote: 'Learn by building, stay curious, and keep shipping.',
  note: 'Always open to collaborating on ambitious ideas, intelligent software, and high-craft digital products.'
};
