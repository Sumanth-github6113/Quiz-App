import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const TOPICS = [
  { label: 'Science', icon: 'bi-flask', color: 'text-info' },
  { label: 'History', icon: 'bi-book', color: 'text-warning' },
  { label: 'Technology', icon: 'bi-cpu', color: 'text-primary' },
  { label: 'Sports', icon: 'bi-trophy', color: 'text-success' },
  { label: 'Geography', icon: 'bi-globe2', color: 'text-danger' },
  { label: 'Mathematics', icon: 'bi-calculator', color: 'text-info' },
];

const STATS = [
  { value: '10K+', label: 'Quizzes Taken', icon: 'bi-bar-chart-fill', color: 'text-primary' },
  { value: '500+', label: 'Topics Available', icon: 'bi-collection-fill', color: 'text-warning' },
  { value: '98%', label: 'Satisfaction Rate', icon: 'bi-emoji-smile-fill', color: 'text-success' },
  { value: 'AI', label: 'Powered Engine', icon: 'bi-robot', color: 'text-info' },
];

const FEATURES = [
  {
    icon: 'bi-robot',
    title: 'AI-Generated Questions',
    desc: 'Powered by Google Gemini, every quiz is unique. Questions are created in real-time for any topic you can think of.',
    color: 'primary',
  },
  {
    icon: 'bi-stopwatch-fill',
    title: 'Timed Challenges',
    desc: 'Beat the clock on every question. Our 15-second timer keeps you sharp and tests real knowledge under pressure.',
    color: 'warning',
  },
  {
    icon: 'bi-hand-index-thumb-fill',
    title: 'Swipe-to-Answer',
    desc: 'Intuitive slider mechanic — drag right to lock in your answer. More engaging than just tapping a button.',
    color: 'success',
  },
  {
    icon: 'bi-bar-chart-line-fill',
    title: 'Instant Scoring',
    desc: 'See your results the moment you finish. Get a detailed breakdown of your performance with your final score.',
    color: 'info',
  },
  {
    icon: 'bi-layers-fill',
    title: 'Flip Card Animation',
    desc: 'Questions arrive with a slick 3D flip card animation, making the quiz experience feel alive and dynamic.',
    color: 'danger',
  },
  {
    icon: 'bi-moon-stars-fill',
    title: 'Dark & Light Mode',
    desc: 'Seamless theme switching. Quiz comfortably day or night with full Bootstrap 5.3 native dark mode support.',
    color: 'secondary',
  },
];

const HOW_IT_WORKS = [
  { step: '01', icon: 'bi-person-fill', title: 'Enter Your Name', desc: 'Create your player profile — just a quick name to personalise your quiz experience.' },
  { step: '02', icon: 'bi-search', title: 'Choose a Topic', desc: 'Type any topic or pick from our curated suggestions. The AI handles the rest.' },
  { step: '03', icon: 'bi-lightning-fill', title: 'Play & Score', desc: 'Answer 5 AI-generated questions before the timer runs out. Slide to confirm your answers!' },
  { step: '04', icon: 'bi-award-fill', title: 'See Results', desc: 'Get your final score instantly and challenge yourself again on a new topic.' },
];

const Hero = ({ onScrollToForm }) => {
  const navigate = useNavigate();

  return (
    <>
      {/* ─── HERO SECTION ─────────────────────────────────────────────────── */}
      <header className="hero-section position-relative overflow-hidden" aria-label="Hero">
        {/* Animated gradient orbs */}
        <div className="hero-orb hero-orb-1" aria-hidden="true"></div>
        <div className="hero-orb hero-orb-2" aria-hidden="true"></div>
        <div className="hero-orb hero-orb-3" aria-hidden="true"></div>

        <div className="container position-relative z-1">
          <div className="row align-items-center min-vh-100 py-5">
            {/* Left: Text */}
            <div className="col-lg-6 text-center text-lg-start pt-5 pt-lg-0">
              {/* Badge */}
              <div className="d-inline-flex align-items-center gap-2 hero-badge mb-4">
                <span className="badge bg-primary rounded-pill px-2 py-1 small">NEW</span>
                <span className="text-muted small fw-medium">Gemini 2.5 Flash Powered</span>
                <i className="bi bi-arrow-right small text-muted"></i>
              </div>

              <h1 className="hero-title fw-black mb-4">
                Master Any
                <span className="hero-gradient-text d-block">Topic. Instantly.</span>
              </h1>

              <p className="hero-subtitle text-muted mb-5">
                Challenge yourself with AI-generated quizzes on any subject. From science to sports — 
                real-time questions, a ticking timer, and instant results. 
                <span className="text-primary fw-semibold"> Are you ready?</span>
              </p>

              {/* CTA Buttons */}
              <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start mb-5">
                <button
                  className="btn btn-primary btn-lg rounded-pill px-5 fw-bold hero-cta-btn"
                  onClick={onScrollToForm}
                >
                  <i className="bi bi-play-circle-fill me-2"></i>Start Free Quiz
                </button>
                <a href="#how-it-works" className="btn btn-outline-secondary btn-lg rounded-pill px-5 fw-semibold">
                  <i className="bi bi-info-circle me-2"></i>How It Works
                </a>
              </div>

              {/* Social proof */}
              <div className="d-flex align-items-center gap-3 justify-content-center justify-content-lg-start">
                <div className="avatar-stack">
                  {['#e74c3c','#3498db','#2ecc71','#f39c12'].map((c, i) => (
                    <div key={i} className="avatar-dot" style={{ background: c }}></div>
                  ))}
                </div>
                <span className="text-muted small">
                  <strong className="text-body">10,000+</strong> quizzes played this month
                </span>
              </div>
            </div>

            {/* Right: Bento preview cards */}
            <div className="col-lg-6 d-none d-lg-block">
              <div className="hero-bento">
                {/* Main card */}
                <div className="hero-bento-main glass-card rounded-4 p-4 shadow-lg">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div className="hero-bento-icon bg-primary bg-opacity-10 text-primary rounded-3 p-2">
                      <i className="bi bi-robot fs-4"></i>
                    </div>
                    <div>
                      <div className="fw-bold">AI Quiz Engine</div>
                      <div className="text-muted small">Generating questions…</div>
                    </div>
                    <div className="ms-auto">
                      <span className="badge bg-success rounded-pill">Live</span>
                    </div>
                  </div>
                  {/* Mock question */}
                  <div className="p-3 rounded-3 bg-body-secondary mb-3">
                    <div className="fw-semibold mb-2 small">What is the speed of light?</div>
                    {['299,792 km/s','150,000 km/s','500,000 km/s','100,000 km/s'].map((opt, i) => (
                      <div
                        key={i}
                        className={`d-flex align-items-center gap-2 p-2 rounded-2 mb-1 small ${i === 0 ? 'bg-primary bg-opacity-25 text-primary fw-semibold' : 'bg-body-tertiary'}`}
                      >
                        <i className={`bi ${i === 0 ? 'bi-check-circle-fill text-primary' : 'bi-circle'}`}></i>
                        {opt}
                      </div>
                    ))}
                  </div>
                  {/* Timer bar */}
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-stopwatch text-warning"></i>
                    <div className="progress flex-grow-1" style={{ height: '6px' }}>
                      <div className="progress-bar bg-warning" style={{ width: '60%' }}></div>
                    </div>
                    <span className="text-warning fw-bold small">9s</span>
                  </div>
                </div>

                {/* Stats chips */}
                <div className="hero-bento-chips">
                  {STATS.map((s, i) => (
                    <div key={i} className="glass-card rounded-3 p-3 text-center hero-chip">
                      <i className={`bi ${s.icon} fs-5 ${s.color} mb-1 d-block`}></i>
                      <div className="fw-black fs-5">{s.value}</div>
                      <div className="text-muted" style={{ fontSize: '0.7rem' }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator position-absolute bottom-0 start-50 translate-middle-x pb-4">
          <a href="#features" className="text-muted d-flex flex-column align-items-center gap-1 text-decoration-none">
            <span className="small">Scroll</span>
            <i className="bi bi-chevron-double-down scroll-bounce"></i>
          </a>
        </div>
      </header>

      {/* ─── STATS BANNER ─────────────────────────────────────────────────── */}
      <section className="stats-banner py-4 border-top border-bottom">
        <div className="container">
          <div className="row g-3 justify-content-center text-center">
            {STATS.map((s, i) => (
              <div key={i} className="col-6 col-md-3">
                <div className="d-flex flex-column align-items-center">
                  <i className={`bi ${s.icon} fs-3 ${s.color} mb-1`}></i>
                  <span className="fw-black fs-3">{s.value}</span>
                  <span className="text-muted small">{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TOPIC CHIPS ──────────────────────────────────────────────────── */}
      <section className="py-4 bg-body-secondary">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <span className="text-muted me-2 align-self-center small fw-semibold">POPULAR TOPICS:</span>
            {TOPICS.map((t, i) => (
              <button
                key={i}
                className="btn btn-sm btn-outline-primary rounded-pill"
                onClick={() => navigate(`/?topic=${encodeURIComponent(t.label)}`)}
              >
                <i className={`bi ${t.icon} me-1 ${t.color}`}></i>{t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES SECTION ─────────────────────────────────────────────── */}
      <section id="features" className="py-6">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2 mb-3">Features</span>
            <h2 className="display-5 fw-black mb-3">
              Everything You Need to<br />
              <span className="text-primary">Quiz Like a Pro</span>
            </h2>
            <p className="text-muted lead col-md-7 mx-auto">
              Designed with a Bootstrap 5 + Bootswatch Quartz foundation — sharp UI, smooth animations, and AI brains underneath.
            </p>
          </div>

          <div className="row g-4">
            {FEATURES.map((f, i) => (
              <div key={i} className="col-md-6 col-lg-4">
                <div className="feature-card glass-card rounded-4 p-4 h-100 position-relative overflow-hidden">
                  <div className={`feature-icon bg-${f.color} bg-opacity-10 text-${f.color} rounded-3 p-3 d-inline-flex mb-3`}>
                    <i className={`bi ${f.icon} fs-4`}></i>
                  </div>
                  <h5 className="fw-bold mb-2">{f.title}</h5>
                  <p className="text-muted mb-0 small">{f.desc}</p>
                  <div className={`feature-card-glow bg-${f.color}`} aria-hidden="true"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-6 bg-body-secondary">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2 mb-3">Simple Process</span>
            <h2 className="display-5 fw-black mb-3">
              Quiz in <span className="text-success">4 Easy Steps</span>
            </h2>
            <p className="text-muted lead">No sign-ups. No downloads. Just pick a topic and go.</p>
          </div>

          <div className="row g-4 position-relative">
            {/* Connector line (desktop) */}
            <div className="steps-connector d-none d-lg-block" aria-hidden="true"></div>
            {HOW_IT_WORKS.map((s, i) => (
              <div key={i} className="col-sm-6 col-lg-3">
                <div className="text-center step-card">
                  <div className="step-number-badge mx-auto mb-3">{s.step}</div>
                  <div className="step-icon-wrap mx-auto mb-3">
                    <i className={`bi ${s.icon} fs-2 text-primary`}></i>
                  </div>
                  <h5 className="fw-bold mb-2">{s.title}</h5>
                  <p className="text-muted small mb-0">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ───────────────────────────────────────────────────── */}
      <section className="cta-banner py-6 position-relative overflow-hidden">
        <div className="cta-orb cta-orb-1" aria-hidden="true"></div>
        <div className="cta-orb cta-orb-2" aria-hidden="true"></div>
        <div className="container position-relative z-1 text-center">
          <h2 className="display-5 fw-black mb-3 text-white">
            Ready to Test Your Knowledge?
          </h2>
          <p className="lead text-white text-opacity-75 mb-5 col-md-6 mx-auto">
            Jump in now — it's free, instant, and powered by Google's latest AI. 
            Pick any topic and see how you score!
          </p>
          <button
            className="btn btn-light btn-lg rounded-pill px-5 fw-bold shadow-lg"
            onClick={onScrollToForm}
          >
            <i className="bi bi-play-circle-fill me-2 text-primary"></i>
            Launch Your Quiz
          </button>
        </div>
      </section>
    </>
  );
};

export default Hero;
