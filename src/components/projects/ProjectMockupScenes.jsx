import React from 'react';

/**
 * 12 Domain-Specific UI Mockups & Editorial Vector Previews
 * Styled strictly in the portfolio palette (#F6F4EF, #FFFFFF, #ECEAE2, #899582, #768F68, #374431, #222321).
 */

function ClosetChaosScene() {
  return (
    <div className="mockup-scene is-closetchaos">
      <div className="mockup-chrome">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="mockup-url">ClosetChaos · Outfit Studio</span>
        <span className="mockup-pill-soft">24°C Clear</span>
      </div>

      <div className="mockup-split-app">
        <div className="mockup-mini-nav">
          <span className="mockup-nav-item is-active">Stylist AI</span>
          <span className="mockup-nav-item">Wardrobe</span>
          <span className="mockup-nav-item">Trips</span>
          <span className="mockup-nav-item">History</span>
        </div>

        <div className="mockup-app-main">
          <div className="mockup-garment-grid">
            <div className="mockup-garment-card">
              <svg viewBox="0 0 36 32" className="mockup-garment-svg" fill="none">
                <path
                  d="M11 5L18 9L25 5L31 11L27 16L24 14V28H12V14L9 16L5 11L11 5Z"
                  fill="#F6F4EF"
                  stroke="#374431"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
              <span>White Shirt</span>
            </div>
            <div className="mockup-garment-card">
              <svg viewBox="0 0 36 32" className="mockup-garment-svg" fill="none">
                <path
                  d="M11 4H25L27 28H20L18 15L16 28H9L11 4Z"
                  fill="#E4E8DD"
                  stroke="#374431"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Blue Jeans</span>
            </div>
          </div>

          <div className="mockup-ai-chat-pill">
            <span className="mockup-ai-dot" />
            <span>Gemini AFC · Paired from wardrobe + weather tools</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FoodOrderingScene() {
  return (
    <div className="mockup-scene is-food">
      <div className="mockup-chrome">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="mockup-url">oodie.netlify.app/menu</span>
        <span className="mockup-pill-solid">Cart (3)</span>
      </div>

      <div className="mockup-food-layout">
        <div className="mockup-food-catalog">
          <div className="mockup-search-strip">
            <span>Search dishes, bowls...</span>
            <div className="mockup-mini-tabs">
              <span className="is-on">All</span>
              <span>Mains</span>
              <span>Drinks</span>
            </div>
          </div>

          <div className="mockup-dish-row">
            <div className="mockup-dish-card">
              <svg viewBox="0 0 32 24" className="mockup-dish-svg" fill="none">
                <path d="M4 12H28C28 18.5 23 22 16 22C9 22 4 18.5 4 12Z" fill="#E4E8DD" stroke="#374431" strokeWidth="1.3" />
                <circle cx="12" cy="9" r="2.2" fill="#899582" />
                <circle cx="19" cy="8.5" r="2" fill="#768F68" />
              </svg>
              <div className="mockup-dish-meta">
                <strong>Herb Bowl</strong>
                <span>+ 1</span>
              </div>
            </div>
            <div className="mockup-dish-card">
              <svg viewBox="0 0 32 24" className="mockup-dish-svg" fill="none">
                <rect x="6" y="7" width="20" height="12" rx="6" fill="#F6F4EF" stroke="#374431" strokeWidth="1.3" />
                <path d="M9 13H23" stroke="#768F68" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <div className="mockup-dish-meta">
                <strong>Wrap Plate</strong>
                <span>+ 2</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mockup-cart-drawer">
          <span className="mockup-cart-title">Order Bag</span>
          <div className="mockup-cart-line">
            <span>Saved</span>
            <strong>localStorage</strong>
          </div>
          <div className="mockup-cart-btn">Checkout →</div>
        </div>
      </div>
    </div>
  );
}

function PincodeExplorerScene() {
  return (
    <div className="mockup-scene is-pincode">
      <div className="mockup-chrome">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="mockup-url">GET /api/search/560034</span>
        <span className="mockup-pill-soft">SQLite</span>
      </div>

      <div className="mockup-pincode-grid">
        <div className="mockup-pincode-search-col">
          <div className="mockup-input-box">
            <strong>560034</strong>
            <span className="mockup-swap-tag">↔ Locality</span>
          </div>

          <div className="mockup-result-list">
            <div className="mockup-result-row is-primary">
              <span className="mockup-pin-code">560034</span>
              <span className="mockup-pin-area">Koramangala</span>
            </div>
            <div className="mockup-result-row">
              <span className="mockup-pin-code">560001</span>
              <span className="mockup-pin-area">MG Road · BLR</span>
            </div>
          </div>
        </div>

        <div className="mockup-map-preview">
          <svg viewBox="0 0 96 84" className="mockup-map-svg" fill="none">
            <path d="M8 22H88M8 54H88M28 6V78M64 6V78" stroke="#899582" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="52" cy="40" r="18" fill="#899582" fillOpacity="0.16" />
            <path
              d="M52 24C45.9 24 41 28.9 41 35C41 43.2 52 54 52 54C52 54 63 43.2 63 35C63 28.9 58.1 24 52 24Z"
              fill="#374431"
            />
            <circle cx="52" cy="35" r="4" fill="#F6F4EF" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function FusionServicesScene() {
  return (
    <div className="mockup-scene is-fusion">
      <div className="mockup-chrome">
        <span className="mockup-brand-mini">FUSION SERVICES</span>
        <div className="mockup-nav-underline-demo">
          <span className="is-active">Services</span>
          <span>Portfolio</span>
          <span>Contact</span>
        </div>
      </div>

      <div className="mockup-fusion-hero">
        <div className="mockup-fusion-copy">
          <span className="mockup-pill-soft">B2B INDUSTRIAL</span>
          <strong>Precision Manufacturing &amp; Engineering</strong>
          <div className="mockup-fusion-tiles">
            <span>CNC Parts</span>
            <span>Assembly</span>
          </div>
        </div>

        <div className="mockup-fusion-graphic">
          <svg viewBox="0 0 84 80" className="mockup-iso-svg" fill="none">
            <polygon
              points="42,10 70,25 70,55 42,70 14,55 14,25"
              fill="#E4E8DD"
              stroke="#374431"
              strokeWidth="1.6"
            />
            <path d="M42 10V40M42 40L70 25M42 40L14 25M42 40V70" stroke="#768F68" strokeWidth="1.3" />
            <circle cx="42" cy="40" r="5" fill="#374431" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function StudyAssistantScene() {
  return (
    <div className="mockup-scene is-study">
      <div className="mockup-chrome">
        <div className="mockup-tabs-bar">
          <span className="is-active">Summarizer</span>
          <span>Quiz Practice</span>
          <span>Explainer</span>
        </div>
        <span className="mockup-pill-soft">Retry 2^n</span>
      </div>

      <div className="mockup-study-grid">
        <div className="mockup-notes-card">
          <span className="mockup-micro-head">SOURCE NOTES</span>
          <div className="mockup-skeleton-lines">
            <span className="w-90" />
            <span className="w-75" />
            <span className="w-85" />
          </div>
        </div>

        <div className="mockup-summary-card">
          <span className="mockup-micro-head">AI SUMMARY</span>
          <div className="mockup-bullet-list">
            <span>• Core mechanism distilled</span>
            <span>• Key takeaways structured</span>
            <span>• Active recall prompt ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PyBattleXScene() {
  return (
    <div className="mockup-scene is-pybattlex">
      <div className="mockup-chrome">
        <span className="mockup-url">python battle_game.py</span>
        <span className="mockup-pill-soft">TURN LOOP</span>
      </div>

      <div className="mockup-arena-stage">
        <div className="mockup-fighters-row">
          <div className="mockup-fighter-box">
            <span className="mockup-fighter-role">HERO</span>
            <strong>HP 84 / 100</strong>
            <div className="mockup-hp-ticks" aria-hidden="true">
              <span className="is-full" />
              <span className="is-full" />
              <span className="is-full" />
              <span className="is-full" />
              <span />
            </div>
          </div>

          <span className="mockup-vs-badge">VS</span>

          <div className="mockup-fighter-box is-enemy">
            <span className="mockup-fighter-role">AI RIVAL</span>
            <strong>HP 52 / 100</strong>
            <div className="mockup-hp-ticks" aria-hidden="true">
              <span className="is-full" />
              <span className="is-full" />
              <span className="is-full" />
              <span />
              <span />
            </div>
          </div>
        </div>

        <div className="mockup-move-keys">
          <span>[1] Attack</span>
          <span>[2] Special</span>
          <span>[3] Defend</span>
          <span>[4] Heal</span>
        </div>
      </div>
    </div>
  );
}

function PageTurnScene() {
  return (
    <div className="mockup-scene is-pageturn">
      <div className="mockup-chrome">
        <span className="mockup-url">GET /loan-details</span>
        <span className="mockup-pill-solid">200 OK</span>
      </div>

      <div className="mockup-schema-body">
        <div className="mockup-table-nodes">
          <div className="mockup-db-node">
            <strong>readers</strong>
            <span>id · name</span>
          </div>
          <span className="mockup-join-tag">JOIN</span>
          <div className="mockup-db-node is-center">
            <strong>loans</strong>
            <span>book_id</span>
          </div>
          <span className="mockup-join-tag">JOIN</span>
          <div className="mockup-db-node">
            <strong>books</strong>
            <span>genre · page</span>
          </div>
        </div>
        <div className="mockup-api-bar">
          <span>Pagination ?limit=10</span>
          <span>SQLite Relational Schema</span>
        </div>
      </div>
    </div>
  );
}

function BackendLabsScene() {
  return (
    <div className="mockup-scene is-backend">
      <div className="mockup-chrome">
        <span className="mockup-url">POST /login · Express.js</span>
        <span className="mockup-pill-soft">JWT Auth</span>
      </div>

      <div className="mockup-labs-flow">
        <div className="mockup-lab-steps">
          <span>01 HTTP</span>
          <span>02 DB</span>
          <span>03 REST</span>
          <span className="is-on">04 Auth</span>
        </div>

        <div className="mockup-token-card">
          <svg viewBox="0 0 24 24" className="mockup-lock-svg" fill="none">
            <rect x="5" y="10" width="14" height="10" rx="3" stroke="#374431" strokeWidth="1.5" fill="#E4E8DD" />
            <path d="M8.5 10V7.5C8.5 5.5 10 4 12 4C14 4 15.5 5.5 15.5 7.5V10" stroke="#374431" strokeWidth="1.5" />
          </svg>
          <div>
            <strong>bcrypt + Bearer Token</strong>
            <span>Verified 4-lab backend progression</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PuzzleArenaScene() {
  return (
    <div className="mockup-scene is-puzzle">
      <div className="mockup-chrome">
        <span className="mockup-url">Mission · Python Quiz</span>
        <span className="mockup-pill-solid">00:18</span>
      </div>

      <div className="mockup-puzzle-grid">
        <div className="mockup-mission-box">
          <span className="mockup-micro-head">TIMED MISSION</span>
          <strong>+120 Speed Bonus</strong>
          <span className="mockup-code-chip">def solve(x): ...</span>
        </div>

        <div className="mockup-leaderboard-box">
          <span className="mockup-micro-head">LEADERBOARD</span>
          <div className="mockup-lb-row is-top">
            <span>#1</span>
            <strong>940 pts</strong>
          </div>
          <div className="mockup-lb-row">
            <span>#2</span>
            <span>875 pts</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuestionGeneratorScene() {
  return (
    <div className="mockup-scene is-qgen">
      <div className="mockup-chrome">
        <span className="mockup-url">Assessment Studio</span>
        <span className="mockup-pill-soft">Key ✓</span>
      </div>

      <div className="mockup-qgen-body">
        <div className="mockup-format-chips">
          <span className="is-on">MCQ</span>
          <span>Short</span>
          <span>T / F</span>
          <span>Fill-Blank</span>
        </div>

        <div className="mockup-q-preview">
          <div className="mockup-q-item">
            <strong>Q1.</strong>
            <span>Generated prompt w/ answer key</span>
          </div>
          <div className="mockup-q-item">
            <strong>Q2.</strong>
            <span>Numbered assessment export</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StudentQueueScene() {
  return (
    <div className="mockup-scene is-queue">
      <div className="mockup-chrome">
        <span className="mockup-url">STL std::queue&lt;Student&gt;</span>
        <span className="mockup-pill-soft">O(1) FIFO</span>
      </div>

      <div className="mockup-queue-body">
        <div className="mockup-fifo-track">
          <div className="mockup-token-node is-front">
            <small>FRONT</small>
            <strong>#101</strong>
          </div>
          <span className="mockup-arrow-link">→</span>
          <div className="mockup-token-node">
            <small>WAIT</small>
            <strong>#102</strong>
          </div>
          <span className="mockup-arrow-link">→</span>
          <div className="mockup-token-node is-rear">
            <small>REAR</small>
            <strong>#103</strong>
          </div>
        </div>

        <div className="mockup-api-bar">
          <span>enqueue O(1) · dequeue O(1)</span>
          <span>Est: 5m / token</span>
        </div>
      </div>
    </div>
  );
}

function SumMasterScene() {
  return (
    <div className="mockup-scene is-summaster">
      <div className="mockup-chrome">
        <span className="mockup-url">MathSprint Challenge</span>
        <span className="mockup-pill-solid">30s Timer</span>
      </div>

      <div className="mockup-math-stage">
        <div className="mockup-math-equation">
          <span>24 + 19 =</span>
          <strong className="mockup-math-answer">43</strong>
        </div>
        <div className="mockup-math-stats">
          <span className="mockup-math-valid">✓ Verified</span>
          <span>Score: 14</span>
        </div>
      </div>
    </div>
  );
}

const SCENE_MAP = {
  'closetchaos-ai': ClosetChaosScene,
  'food-ordering-app': FoodOrderingScene,
  'bangalore-pincode-explorer': PincodeExplorerScene,
  'fusion-services-website': FusionServicesScene,
  'interactive-study-assistant': StudyAssistantScene,
  pybattlex: PyBattleXScene,
  'pageturn-library': PageTurnScene,
  'backend-development-labs': BackendLabsScene,
  'puzzel-arena': PuzzleArenaScene,
  'interactive-question-generator': QuestionGeneratorScene,
  'student-queue-management-system': StudentQueueScene,
  summaster: SumMasterScene,
};

/**
 * Renders the domain-tailored UI mockup scene corresponding to `projectId`.
 */
export default function ProjectMockupScenes({ projectId }) {
  const SceneComponent = SCENE_MAP[projectId] || ClosetChaosScene;
  return <SceneComponent />;
}
