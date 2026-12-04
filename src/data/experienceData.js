/**
 * Experience Page Data (05. Experience)
 * Grounded strictly in verified portfolio, resume (Sahithya_Kacharla_Resume.pdf),
 * and public GitHub repository data (https://github.com/SahithyaKacharla).
 *
 * HOW TO ADD ORGANISATION LOGOS:
 *   1. Drop organisation logos in `public/logos/` (e.g. `public/logos/fusion-services.png`)
 *      and set `logoUrl: '/logos/fusion-services.png'` on the matching entry.
 */

export const experienceHeroData = {
  sectionLabel: "01 / WHAT I'VE DONE",
  heading: 'Experience & Beyond',
  subtitle: 'Internships, open-source contributions, and community leadership.',
  resumeUrl: '/Sahithya_Kacharla_Resume.pdf',
};

export const experienceTimelineData = {
  sectionLabel: '02 / PROFESSIONAL & TECHNICAL EXPERIENCE',
  heading: 'Where engineering fundamentals meet real-world delivery.',
  entries: [
    {
      id: 'exp-fusion-services',
      index: '01',
      organisation: 'Fusion Services',
      role: 'Full Stack AI Native Intern',
      duration: 'June 2026',
      locationOrMode: 'India',
      logoUrl: null, // Optional: drop image in public/logos/ and set path here
      monogram: 'FS',
      typeBadge: 'VERIFIED INTERNSHIP',
      responsibilities: [
        'Independently built and shipped a responsive B2B corporate web platform.',
        'Created modular UI sections, smooth animations, and mobile drawer navigation.',
        'Deployed production-ready HTML5, CSS3, and JavaScript code across all viewports.',
      ],
      skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Frontend Architecture'],
      links: [
        {
          label: 'Live Website',
          url: 'https://fusionservices.netlify.app/',
          primary: true,
        },
        {
          label: 'GitHub Repo',
          url: 'https://github.com/SahithyaKacharla/fusion-services-website',
          primary: false,
        },
        {
          label: 'Certificate',
          url: 'https://drive.google.com/file/d/10WRbb5whbp6MqxTyLv8HcJEg5oNzbWEw/view',
          primary: false,
        },
      ],
    },
    {
      id: 'exp-lfx-opensource',
      index: '02',
      organisation: 'Linux Foundation LFX Mentorship Track',
      role: 'Open-Source Contributor & Mentorship Preparation',
      duration: '2025 — Present',
      locationOrMode: 'Remote · GitHub Collaborative Workflow',
      logoUrl: null,
      monogram: 'LF',
      typeBadge: 'OPEN-SOURCE READINESS',
      responsibilities: [
        'Studied upstream PR workflows in cloud-native repos like Kmesh and KubeEdge.',
        'Practiced Linux CLI, Docker containerization, and disciplined Git/GitHub branching.',
        'Maintained clean engineering standards across 12+ public full-stack and AI repositories.',
      ],
      skills: ['Git', 'GitHub', 'Linux', 'Docker', 'Open Source'],
      links: [
        {
          label: 'GitHub Profile',
          url: 'https://github.com/SahithyaKacharla',
          primary: false,
        },
      ],
    },
  ],
};

export const leadershipData = {
  sectionLabel: '03 / BEYOND WORK',
  heading: 'Leadership & Involvement',
  subtitle: 'Campus houses, student tech communities, and competitive sprints.',
  items: [
    {
      id: 'lead-iitm-kaziranga',
      index: '01',
      tag: 'STUDENT COMMUNITY',
      role: 'Organizing Team Member',
      organisation: 'IITM Kaziranga House (IIT Madras BS)',
      period: '2025 — Present',
      contribution:
        'Coordinated house initiatives, student engagement events, and organizing team logistics.',
      learned:
        'Clear communication and shared ownership keep distributed student teams aligned.',
    },
    {
      id: 'lead-university-events',
      index: '02',
      tag: 'EVENT MANAGEMENT',
      role: 'Student Community & Event Coordinator',
      organisation: 'University Tech Initiatives & Campus Communities',
      period: '2025 — Present',
      contribution:
        'Coordinated technical workshops and 5+ student-led initiatives across two university communities.',
      learned:
        'Calm execution turns open ideas into structured events from kickoff to delivery.',
    },
    {
      id: 'lead-hack-hyderabad',
      index: '03',
      tag: 'COMPETITIVE TEAMWORK',
      role: 'Team Builder & Hackathon Participant',
      organisation: 'Hack With Hyderabad',
      period: '2026',
      contribution:
        'Collaborated to scope, build, and pitch a prototype—ranking Top 1000 of 3,000 teams.',
      learned:
        'Rapid MVP scoping under tight deadlines sharpens both teamwork and demo clarity.',
      credentialUrl: 'https://drive.google.com/file/d/1E_Cnm5UHA8cfwqv_7zJyeaDy0fEjWP8r/view',
    },
  ],
};

export const growingThroughExperienceData = {
  sectionLabel: '04 / CAPABILITIES SHAPED IN PRACTICE',
  heading: 'Growing Through Experience',
  subtitle:
    'Eight capabilities built through internships, student communities, and dual-degree sprints.',
  skills: [
    {
      num: '01',
      title: 'Team Collaboration',
      context: 'IITM Kaziranga House · Hackathons',
      reflection:
        'Shipping cleanly in shared codebases and coordinating peer workflows during multi-team campus initiatives.',
    },
    {
      num: '02',
      title: 'Communication',
      context: 'Dynamic Public Speaking · Client Web',
      reflection:
        'Translating technical structure into clear written updates, structured presentations, and persuasive demos.',
    },
    {
      num: '03',
      title: 'Leadership',
      context: 'University Tech Initiatives',
      reflection:
        'Stepping up to coordinate event logistics, align contributors, and guide ideas from planning to execution.',
    },
    {
      num: '04',
      title: 'Problem Solving',
      context: 'DSA · Full-Stack & AI Builds',
      reflection:
        'Decomposing ambiguous engineering constraints from first principles across C++, Python, Flask, and Gemini tools.',
    },
    {
      num: '05',
      title: 'Event Management',
      context: '5+ Student Events & Initiatives',
      reflection:
        'Planning schedules, managing dependencies, and keeping collaborative student events moving smoothly.',
    },
    {
      num: '06',
      title: 'Time Management',
      context: 'Dual-Degree B.Tech & IITM BS',
      reflection:
        'Balancing Aurora × NIAT Computer Science coursework alongside IIT Madras Data Science modules and real builds.',
    },
    {
      num: '07',
      title: 'Adaptability',
      context: 'Hack With Hyderabad · Tech Stacks',
      reflection:
        'Picking up new tools quickly—moving smoothly between C++ data structures, Flask APIs, React 19, and Gemini AFC.',
    },
    {
      num: '08',
      title: 'Creative Thinking',
      context: 'Editorial Interfaces & Motion',
      reflection:
        'Pairing architectural software engineering with tactile layouts, thoughtful micro-interactions, and visual clarity.',
    },
  ],
};

export const experienceClosingData = {
  sectionLabel: '05 / LOOKING AHEAD',
  heading: 'Still Learning. Always Building.',
  subtitle:
    "Every experience adds a new perspective. I'm excited about the opportunities and challenges ahead.",
  ctaLabel: "Let's Connect",
};
