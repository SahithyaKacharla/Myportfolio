import { personalInfo } from './resumeData';

/**
 * Contact Page Data (06. Contact)
 * Grounded strictly in verified details from resumeData.js (`personalInfo`).
 *
 * TO ENABLE SILENT API FORM SUBMISSIONS (without needing the user's email client):
 *   1. Create a free Formspree (https://formspree.io) or Web3Forms endpoint.
 *   2. Add `VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-id` to `.env`.
 *   3. Restart `npm run dev` — the form will automatically POST JSON to your endpoint.
 */
export const contactConfig = {
  formEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
  recipientEmail: personalInfo.contact.email,
};

export const contactHeroData = {
  sectionLabel: '01 / GET IN TOUCH',
  headingLines: ['Have something in mind?', "Let's make it happen."],
  description:
    "I'm always excited to explore new opportunities, collaborate on meaningful projects, and connect with people who love building things.",
};

export const contactDetailsData = {
  sectionLabel: '02 / DIRECT CHANNELS',
  heading: 'Reach out directly.',
  cards: [
    {
      id: 'contact-email',
      kicker: 'EMAIL',
      label: 'Email',
      value: personalInfo.contact.email,
      href: `mailto:${personalInfo.contact.email}`,
      actionText: 'Open Email',
      copyable: true,
      external: false,
    },
    {
      id: 'contact-github',
      kicker: 'CODE & REPOS',
      label: 'GitHub',
      value: '@SahithyaKacharla',
      href: personalInfo.contact.github,
      actionText: 'View Repositories',
      copyable: false,
      external: true,
    },
    {
      id: 'contact-linkedin',
      kicker: 'PROFESSIONAL',
      label: 'LinkedIn',
      value: 'Sahithya Kacharla',
      href: personalInfo.contact.linkedin,
      actionText: 'Connect on LinkedIn',
      copyable: false,
      external: true,
    },
  ],
};

export const contactFormMeta = {
  sectionLabel: '03 / SEND A NOTE',
  heading: 'Drop me a message.',
  subtitle:
    'Share details about an internship, technical collaboration, open-source effort, or product idea.',
};

export const opportunitiesData = {
  sectionLabel: '04 / AVAILABILITY',
  heading: 'Currently open to...',
  subtitle:
    'Select any card below to pre-fill a conversation topic in the message form.',
  items: [
    {
      id: 'opp-internships',
      num: '01',
      tag: 'ENGINEERING',
      title: 'Internship Opportunities',
      description:
        'Full-stack web, Python backend, and AI-native engineering internships building real user products.',
      suggestedSubject: 'Internship Opportunity Inquiry',
    },
    {
      id: 'opp-aiml',
      num: '02',
      tag: 'APPLIED AI',
      title: 'AI/ML Collaborations',
      description:
        'Exploring practical LLM workflows, tool-calling agents, data analytics, and educational AI apps.',
      suggestedSubject: 'AI/ML Collaboration Inquiry',
    },
    {
      id: 'opp-oss',
      num: '03',
      tag: 'COMMUNITY',
      title: 'Open Source Contributions',
      description:
        'Contributing to collaborative Git workflows, developer tooling, Linux ecosystem, and LFX-aligned projects.',
      suggestedSubject: 'Open Source Contribution Discussion',
    },
    {
      id: 'opp-creative',
      num: '04',
      tag: 'DESIGN & CODE',
      title: 'Creative Projects',
      description:
        'Partnering on editorial interfaces, interactive prototypes, hackathons, and thoughtful web experiences.',
      suggestedSubject: 'Creative Project Collaboration',
    },
  ],
};

export const contactClosingData = {
  sectionLabel: '05 / FINAL NOTE',
  heading: 'Good things start with a conversation.',
  email: personalInfo.contact.email,
};
