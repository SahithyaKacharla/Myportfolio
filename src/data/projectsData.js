/**
 * Projects Page Data (04. Projects)
 * Grounded strictly in verified public repositories at https://github.com/SahithyaKacharla.
 *
 * HOW TO ADD THUMBNAILS, SCREENSHOTS, OR LIVE DEMOS:
 *   1. Place curated 16:9 card visuals in `public/images/projects/` and set `thumbnailUrl`.
 *   2. Place application screenshots in `public/screenshots/` and set `screenshotUrl` to surface them in Case Study details.
 *   3. Set `liveUrl: 'https://...'` if you deploy an additional live build.
 */

export const projectsHeroData = {
  sectionLabel: '01 / SELECTED WORKS · 2025—2029',
  heading: "Things I've Built.",
  subtitle:
    'A collection of ideas, experiments, and solutions brought to life through architectural craft, full-stack web engineering, and applied AI.',
};

export const projectCategoryTabs = [
  { id: 'all', label: 'All', slug: null, shortcut: '1' },
  { id: 'ai', label: 'AI & ML', slug: 'ai', shortcut: '2' },
  { id: 'web', label: 'Web Development', slug: 'web', shortcut: '3' },
  { id: 'python', label: 'Python', slug: 'python', shortcut: '4' },
  { id: 'fullstack', label: 'Full-Stack', slug: 'fullstack', shortcut: '5' },
];

export const featuredProjectsData = [
  {
    id: 'closetchaos-ai',
    kicker: '01 // AI & ML · FULL-STACK AGENT',
    contextBadge: 'MULTI-TOOL AFC',
    title: 'ClosetChaos AI',
    description:
      'Intelligent wardrobe styling platform combining a FastAPI agent powered by Google Gemini Automatic Function Calling (wardrobe, wear history, trip, and weather tools) with an 8-page React dashboard.',
    primaryCategory: 'AI & ML',
    categories: ['AI & ML', 'Web Development', 'Python', 'Full-Stack'],
    tech: ['FastAPI', 'React.js', 'Python', 'Gemini API', 'Vite'],
    matchSkills: [
      'Python',
      'React.js',
      'Vite',
      'Gemini API',
      'REST APIs',
      'JavaScript',
      'CSS3',
      'HTML5',
      'Git',
      'GitHub',
      'VS Code',
    ],
    githubUrl: 'https://github.com/SahithyaKacharla/closetchaos-ai',
    liveUrl: null,
    thumbnailUrl: '/images/projects/closetchaos-ai.jpg',
    screenshotUrl: null,
    previewConfig: {
      monogram: 'CC',
      tag: 'AGENT WORKFLOW',
      motif: 'agent',
      nodes: ['Wardrobe Tool', 'Gemini AFC', 'Outfit Studio'],
      meta: 'FastAPI + React 19',
      wireframeTitle: 'ClosetChaos Studio',
      wireframeRows: ['Stylist Chat · /chat', '8 Route Views · Context Store', '4 Tool Bindings Active'],
    },
    caseStudy: {
      role: 'Full-Stack & AI Engineer',
      scope: 'FastAPI Service · Gemini AFC Agent · 8-Page React 19 SPA',
      architectureSummary:
        'Decouples HTTP routing in FastAPI (main.py), system instructions (prompts.py), and Gemini async chat orchestration (agent.py) from an 8-page React + Vite wardrobe dashboard.',
      architectureLayers: [
        {
          layer: 'Frontend Workspace',
          stack: 'React.js · React Router · Vite · WardrobeContext',
          detail: 'Coordinates Dashboard, Wardrobe, Outfit Studio, Stylist, Trips, Wear History, Weather, and Settings pages.',
        },
        {
          layer: 'FastAPI Service Layer',
          stack: 'FastAPI · Pydantic · StaticFiles (/uploads)',
          detail: 'Validates chat and clothing CRUD payloads, serves uploaded wardrobe imagery, and routes requests to the agent.',
        },
        {
          layer: 'Agent & Tool Engine',
          stack: 'Python · google-genai · Gemini AFC',
          detail: 'Uses Automatic Function Calling across get_wardrobe, get_wear_history, get_trip_info, and get_weather.',
        },
      ],
      highlights: [
        {
          title: 'Gemini Automatic Function Calling (AFC)',
          detail:
            'Equipped ClosetChaosAgent with four domain tools (wardrobe inventory, wear history, trips, and weather) so responses inspect real user items instead of hallucinating garments.',
        },
        {
          title: 'Transient Provider Fallback Chain',
          detail:
            'Implemented async exception handling in agent.py that detects HTTP 503 (unavailable) or 429 (quota) responses and cascades smoothly across candidate Gemini Flash models.',
        },
        {
          title: 'Separation of Concerns Architecture',
          detail:
            'Isolated FastAPI HTTP transport, system persona prompts, JSON wardrobe CRUD tools, and static file uploads so model swaps or UI changes never couple routes to prompts.',
        },
      ],
    },
  },
  {
    id: 'food-ordering-app',
    kicker: '02 // WEB DEVELOPMENT',
    contextBadge: 'LIVE ON NETLIFY',
    title: 'Food Ordering App',
    description:
      'Multi-page React web application built with Vite and React Router, featuring interactive menu exploration, real-time search, category filtering, quantity controls, and localStorage cart persistence.',
    primaryCategory: 'Web Development',
    categories: ['Web Development'],
    tech: ['React.js', 'JavaScript', 'Vite', 'CSS3', 'HTML5'],
    matchSkills: ['React.js', 'JavaScript', 'Vite', 'CSS3', 'HTML5', 'Git', 'GitHub', 'VS Code'],
    githubUrl: 'https://github.com/SahithyaKacharla/food-ordering-app',
    liveUrl: 'https://oodie.netlify.app/',
    thumbnailUrl: '/images/projects/food-ordering-app.jpg',
    screenshotUrl: null,
    previewConfig: {
      monogram: 'FO',
      tag: 'MULTI-PAGE SPA',
      motif: 'commerce',
      nodes: ['Live Search', 'Category Filter', 'Persistent Cart'],
      meta: 'React Router + Vite',
      wireframeTitle: 'oodie.netlify.app',
      wireframeRows: ['Home / Menu / Cart Routes', 'Category Filter + Search', 'localStorage Order State'],
    },
    caseStudy: {
      role: 'Frontend Developer',
      scope: 'React 19 · React Router v7 · Deployed SPA on Netlify',
      architectureSummary:
        'Single-page storefront built with reusable FoodCard and SearchBar components synchronized with persistent browser storage.',
      architectureLayers: [
        {
          layer: 'Routing & Pages',
          stack: 'React Router DOM v7 (Home, Menu, Cart, About)',
          detail: 'Client-side page transitions keeping shared Navbar and Footer state intact.',
        },
        {
          layer: 'Catalog & Filtering',
          stack: 'React Hooks · foodData.js · SearchBar',
          detail: 'Filters menu dishes simultaneously by category pills and live search queries.',
        },
        {
          layer: 'Order State Persistence',
          stack: 'Browser localStorage · Quantity Controls',
          detail: 'Persists selected items, item quantities, and dynamic subtotal totals across browser reloads.',
        },
      ],
      highlights: [
        {
          title: 'Zero-Backend Cart Persistence',
          detail:
            'Synchronized cart additions, decrements, and order totals directly with localStorage so active user orders survive refreshes cleanly.',
        },
        {
          title: 'Combined Search & Category Pipeline',
          detail:
            'Built composable state logic combining live text queries in SearchBar with category chips for instant menu filtering.',
        },
        {
          title: 'Component-Driven Styling System',
          detail:
            'Modularized view stylesheets (menu.css, cart.css, foodcard.css) and responsive grid layouts for fast Netlify production deployment.',
        },
      ],
    },
  },
  {
    id: 'bangalore-pincode-explorer',
    kicker: '03 // WEB DEVELOPMENT · PYTHON',
    contextBadge: 'SQLITE INDEXED',
    title: 'Bangalore Pincode Explorer',
    description:
      'Full-stack locality lookup app backed by a Python Flask REST endpoint (/api/search/<query>) and SQLite persistence, enabling instant bidirectional search across Bangalore pincodes and neighborhoods.',
    primaryCategory: 'Full-Stack',
    categories: ['Web Development', 'Python', 'Full-Stack'],
    tech: ['Python', 'Flask', 'SQLite', 'REST APIs', 'JavaScript'],
    matchSkills: [
      'Python',
      'Flask',
      'SQLite',
      'REST APIs',
      'SQL',
      'DBMS',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Problem Solving',
      'Git',
      'GitHub',
      'VS Code',
    ],
    githubUrl: 'https://github.com/SahithyaKacharla/bangalore-pincode-explorer',
    liveUrl: null,
    thumbnailUrl: '/images/projects/bangalore-pincode-explorer.jpg',
    screenshotUrl: null,
    previewConfig: {
      monogram: 'BP',
      tag: 'FLASK REST API',
      motif: 'lookup',
      nodes: ['/api/search', 'SQLite Index', '560034 ↔ Area'],
      meta: 'Flask + SQLite DB',
      wireframeTitle: 'GET /api/search/560034',
      wireframeRows: ['560034 → Koramangala', 'Area → Pincode Match', 'database.db · Render Config'],
    },
    caseStudy: {
      role: 'Full-Stack Developer',
      scope: 'Flask REST Server · SQLite Database · Responsive Web UI',
      architectureSummary:
        'Connects a clean HTML5/CSS3/JavaScript search client to a Python Flask API backed by a pre-seeded SQLite relational store.',
      architectureLayers: [
        {
          layer: 'Search Client UI',
          stack: 'HTML5 · CSS3 · static/script.js',
          detail: 'Dispatches asynchronous search requests and updates locality cards cleanly without page reloads.',
        },
        {
          layer: 'Flask REST Endpoint',
          stack: 'Python · Flask · /api/search/<query>',
          detail: 'Parses incoming pincode or neighborhood queries and returns normalized JSON locality matches.',
        },
        {
          layer: 'SQLite Persistence',
          stack: 'SQLite · create_db.py · database.db',
          detail: 'Seeds and serves local Bangalore pincode/area mappings for instant offline-ready SQL querying.',
        },
      ],
      highlights: [
        {
          title: 'Bidirectional Pincode ↔ Locality Resolution',
          detail:
            'Engineered a single /api/search/<query> route capable of resolving either numeric pincodes (e.g., 560034) or partial area names like Koramangala.',
        },
        {
          title: 'Deterministic Database Seeding',
          detail:
            'Separated schema creation and dataset initialization into create_db.py so database.db builds reproducibly across environments and Render deployments.',
        },
        {
          title: 'Zero-Overhead Stack',
          detail:
            'Delivered low-latency REST JSON lookup using native Python Flask and SQLite without heavy ORM overhead.',
        },
      ],
    },
  },
  {
    id: 'fusion-services-website',
    kicker: '04 // WEB DEVELOPMENT · INTERNSHIP',
    contextBadge: 'INTERNSHIP BUILD',
    title: 'Fusion Services Website',
    description:
      'Responsive corporate B2B web platform developed for Fusion Services during my internship, presenting precision manufacturing capabilities, service catalogs, client portfolio views, and interactive UI motion.',
    primaryCategory: 'Web Development',
    categories: ['Web Development'],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    matchSkills: ['HTML5', 'CSS3', 'JavaScript', 'Git', 'GitHub', 'VS Code'],
    githubUrl: 'https://github.com/SahithyaKacharla/fusion-services-website',
    liveUrl: 'https://fusionservices.netlify.app/',
    thumbnailUrl: '/images/projects/fusion-services-website.jpg',
    screenshotUrl: null,
    previewConfig: {
      monogram: 'FS',
      tag: 'B2B PLATFORM',
      motif: 'corporate',
      nodes: ['Precision Eng.', 'Capabilities', 'Client Portfolio'],
      meta: 'Live Netlify Deploy',
      wireframeTitle: 'fusionservices.netlify.app',
      wireframeRows: ['Animated #nav-underline', 'Products & Portfolio Views', 'Mobile Drawer + Breakpoints'],
    },
    caseStudy: {
      role: 'Frontend Intern Developer',
      scope: 'Corporate Manufacturing Website · Responsive UI · Netlify Deployment',
      architectureSummary:
        'Multi-section B2B industrial web showcase structured around semantic HTML5 landmarks, modular CSS3 grids, and vanilla JavaScript navigation motion.',
      architectureLayers: [
        {
          layer: 'Semantic Structure',
          stack: 'HTML5 · Home, About, Services, Portfolio, Contact',
          detail: 'Presents precision manufacturing capabilities, company overview, and enterprise inquiry routes.',
        },
        {
          layer: 'Visual & Responsive System',
          stack: 'CSS3 · Fluid Grids · Mobile Breakpoints',
          detail: 'Adapts multi-column factory/capability showcases across desktop, tablet, and mobile viewports.',
        },
        {
          layer: 'Navigation Motion',
          stack: 'JavaScript (app.js) · #nav-underline · Mobile Drawer',
          detail: 'Tracks active navigation states with an animated underline slider and interactive mobile menu drawer.',
        },
      ],
      highlights: [
        {
          title: 'Smooth Section Navigation & Underline Tracking',
          detail:
            'Implemented a vanilla JavaScript active underline indicator (#nav-underline) paired with a mobile slide drawer to mirror multi-page clarity without framework bloat.',
        },
        {
          title: 'Industrial B2B Information Architecture',
          detail:
            'Organized precision part manufacturing imagery, enterprise service catalogs, and client portfolio sections into scannable conversion flows.',
        },
        {
          title: 'Production Deployment Workflow',
          detail:
            'Packaged semantic assets cleanly and shipped live to Netlify (fusionservices.netlify.app) with full cross-device viewport verification.',
        },
      ],
    },
  },
  {
    id: 'interactive-study-assistant',
    kicker: '05 // AI & ML · PYTHON',
    contextBadge: null,
    title: 'Interactive Study Assistant',
    description:
      'Multi-mode Gemini AI study companion built with Streamlit—combining Smart Summarizer, interactive Quiz Practice, and Concept Explainer tabs protected by exponential-backoff API retry handling.',
    primaryCategory: 'AI & ML',
    categories: ['AI & ML', 'Python'],
    tech: ['Python', 'Streamlit', 'Gemini API'],
    matchSkills: ['Python', 'Streamlit', 'Gemini API', 'Problem Solving', 'Git', 'GitHub', 'VS Code'],
    githubUrl: 'https://github.com/SahithyaKacharla/interactive-study-assistant',
    liveUrl: null,
    thumbnailUrl: '/images/projects/interactive-study-assistant.jpg',
    screenshotUrl: null,
    previewConfig: {
      monogram: 'SA',
      tag: 'AI TUTOR SUITE',
      motif: 'tutor',
      nodes: ['Summarizer', 'Quiz Practice', 'Explainer'],
      meta: 'Streamlit + Gemini',
      wireframeTitle: '3-Mode AI Study Companion',
      wireframeRows: ['Tab 1: Smart Summarizer', 'Tab 2: Quiz Practice', 'Backoff Retry (2**attempt)'],
    },
    caseStudy: {
      role: 'AI Application Developer',
      scope: 'Streamlit Workspace · Google Gemini SDK · Resilient Inference',
      architectureSummary:
        'Unifies three pedagogical workflows inside a tabbed Streamlit interface powered by Gemini gemini-3.6-flash with automated transient retry recovery.',
      architectureLayers: [
        {
          layer: 'Tabbed Tutor Interface',
          stack: 'Streamlit (st.tabs · Custom CSS)',
          detail: 'Segments Smart Summarizer, Quiz Practice, and Concept Explainer tools into focused inputs.',
        },
        {
          layer: 'Retry-Hardened Inference',
          stack: 'Python · time.sleep(2 ** attempt)',
          detail: 'Retries HTTP 503 and UNAVAILABLE spikes across 3 attempts before surfacing clean user status.',
        },
        {
          layer: 'Foundation Model SDK',
          stack: 'google-genai (gemini-3.6-flash)',
          detail: 'Generates concise study notes, practice prompts, and concept breakdowns authenticated via env keys.',
        },
      ],
      highlights: [
        {
          title: 'Exponential-Backoff API Resilience',
          detail:
            'Built a 3-attempt backoff retry loop (wait_time = 2 ** attempt) specifically targeting Gemini 503 / UNAVAILABLE responses so transient rate spikes recover automatically.',
        },
        {
          title: 'Pedagogical Workflow Separation',
          detail:
            'Decoupled summarization, active recall quiz practice, and intuitive concept explanation into dedicated Streamlit tabs to keep prompts focused.',
        },
        {
          title: 'Fail-Fast Configuration Validation',
          detail:
            'Validates GEMINI_API_KEY availability immediately on startup via st.stop() before any client call is attempted.',
        },
      ],
    },
  },
  {
    id: 'pybattlex',
    kicker: '06 // PYTHON · GAME LOGIC',
    contextBadge: null,
    title: 'PyBattleX',
    description:
      'Interactive Python terminal turn-based combat game featuring hero selection, attack/defense cycles, special abilities, strategic healing, and randomized AI opponent encounters.',
    primaryCategory: 'Python',
    categories: ['Python'],
    tech: ['Python', 'OOP', 'Problem Solving'],
    matchSkills: [
      'Python',
      'OOP',
      'Problem Solving',
      'Data Structures & Algorithms',
      'Git',
      'GitHub',
      'VS Code',
    ],
    githubUrl: 'https://github.com/SahithyaKacharla/PyBattleX',
    liveUrl: null,
    thumbnailUrl: '/images/projects/pybattlex.jpg',
    screenshotUrl: null,
    previewConfig: {
      monogram: 'PX',
      tag: 'TERMINAL ENGINE',
      motif: 'terminal',
      nodes: ['Hero Select', 'Turn State', 'AI Encounter'],
      meta: 'Modular Python CLI',
      wireframeTitle: 'python battle_game.py',
      wireframeRows: ['[1] Attack  [2] Special', '[3] Defend  [4] Heal', 'AI Turn · HP State Loop'],
    },
    caseStudy: {
      role: 'Python Developer',
      scope: 'Turn-Based CLI Engine · Game State Logic · Randomized AI',
      architectureSummary:
        'Modular terminal battle loop managing hero archetype stats, alternating player/AI turns, cooldown-gated abilities, and victory termination conditions.',
      architectureLayers: [
        {
          layer: 'Hero & Stat Initialization',
          stack: 'Python Dictionaries / Functions',
          detail: 'Configures selectable hero attributes, HP caps, damage ranges, and special moves.',
        },
        {
          layer: 'Turn-Based Combat Loop',
          stack: 'State Machine · Input Validation',
          detail: 'Evaluates Attack, Defense mitigation, Special Ability, and Heal actions per round cleanly.',
        },
        {
          layer: 'Randomized AI Opponent',
          stack: 'Python random Module',
          detail: 'Generates varied opponent encounter decisions and damage rolls across repeated runs.',
        },
      ],
      highlights: [
        {
          title: 'Predictable Turn-State Transitions',
          detail:
            'Modeled alternating player/enemy combat rounds with defense mitigation, HP clamping during healing, and clean end-state detection.',
        },
        {
          title: 'Defensive Terminal Input Handling',
          detail:
            'Sanitized CLI action choices so invalid inputs prompt cleanly without crashing mid-battle state.',
        },
        {
          title: 'Varied AI Encounter Balancing',
          detail:
            'Combined weighted random damage variance with opponent response moves for replayable terminal gameplay.',
        },
      ],
    },
  },
];

export const moreExperimentsData = [
  {
    id: 'pageturn-library',
    index: '07',
    type: 'BACKEND REST API',
    title: 'PageTurn Library',
    description:
      'Node.js, Express.js, and SQLite lending API managing readers, books, pagination, genre filtering, and SQL JOIN loan details.',
    categories: ['Web Development'],
    tech: ['Node.js', 'Express.js', 'SQLite', 'REST APIs'],
    matchSkills: ['JavaScript', 'SQLite', 'REST APIs', 'SQL', 'DBMS', 'Git', 'GitHub', 'VS Code'],
    thumbnailUrl: '/images/projects/pageturn-library.jpg',
    githubUrl: 'https://github.com/SahithyaKacharla/PageTurn-Library',
  },
  {
    id: 'backend-development-labs',
    index: '08',
    type: 'BACKEND & AUTH',
    title: 'Backend Development Labs',
    description:
      'Four structured Express.js and SQLite lab builds progressing from HTTP routing and query filtering to bcrypt + JWT authentication.',
    categories: ['Web Development'],
    tech: ['Node.js', 'Express.js', 'JWT', 'SQLite'],
    matchSkills: ['JavaScript', 'SQLite', 'REST APIs', 'SQL', 'DBMS', 'Git', 'GitHub', 'VS Code'],
    thumbnailUrl: '/images/projects/backend-development-labs.jpg',
    githubUrl: 'https://github.com/SahithyaKacharla/Backend-Development-Labs',
  },
  {
    id: 'puzzel-arena',
    index: '09',
    type: 'PYTHON & SQLITE',
    title: 'Puzzle Arena',
    description:
      'Timed Python programming challenge engine with player registration, speed bonus scoring, and persistent SQLite leaderboards.',
    categories: ['Python'],
    tech: ['Python', 'SQLite', 'DBMS'],
    matchSkills: ['Python', 'SQLite', 'SQL', 'DBMS', 'Problem Solving', 'Git', 'GitHub', 'VS Code'],
    thumbnailUrl: '/images/projects/puzzel-arena.jpg',
    githubUrl: 'https://github.com/SahithyaKacharla/puzzel_arena',
  },
  {
    id: 'interactive-question-generator',
    index: '10',
    type: 'ASSESSMENT ENGINE',
    title: 'Question Generator',
    description:
      'Multi-format assessment generator producing numbered MCQ, short-answer, true/false, and fill-in-the-blank exports with paired answer keys from custom prompts.',
    categories: ['AI & ML', 'Python'],
    tech: ['Python', 'Streamlit', 'Gemini API'],
    matchSkills: ['Python', 'Streamlit', 'Gemini API', 'Git', 'GitHub', 'VS Code'],
    thumbnailUrl: '/images/projects/interactive-question-generator.jpg',
    githubUrl: 'https://github.com/SahithyaKacharla/interactive-question-generator',
  },
  {
    id: 'student-queue-management-system',
    index: '11',
    type: 'C++ DATA STRUCTURES',
    title: 'Student Queue System',
    description:
      'C++ console FIFO queue manager supporting O(1) student enqueue/dequeue, token generation, wait estimates, and ID lookup.',
    categories: ['Systems & DSA'],
    tech: ['C++', 'Data Structures', 'FIFO'],
    matchSkills: ['C++', 'Data Structures & Algorithms', 'Problem Solving', 'Git', 'GitHub', 'VS Code'],
    thumbnailUrl: '/images/projects/student-queue-management-system.jpg',
    githubUrl: 'https://github.com/SahithyaKacharla/student-queue-management-system',
  },
  {
    id: 'summaster',
    index: '12',
    type: 'BROWSER GAME',
    title: 'SumMaster (MathSprint)',
    description:
      'Interactive 30-second arithmetic challenge built with vanilla JavaScript DOM updates, real-time scoring, and instant validation.',
    categories: ['Web Development'],
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    matchSkills: ['JavaScript', 'HTML5', 'CSS3', 'Git', 'GitHub', 'VS Code'],
    thumbnailUrl: '/images/projects/summaster.jpg',
    githubUrl: 'https://github.com/SahithyaKacharla/SumMaster',
  },
];

/**
 * Computes how many total verified repositories match a category tab.
 */
export function getCategoryProjectCount(categoryTabId, featured = featuredProjectsData, experiments = moreExperimentsData) {
  const allItems = [...featured, ...experiments];
  if (!categoryTabId || categoryTabId === 'all') return allItems.length;
  const tab = projectCategoryTabs.find((t) => t.id === categoryTabId);
  if (!tab) return allItems.length;
  return allItems.filter((item) => item.categories?.includes(tab.label)).length;
}
