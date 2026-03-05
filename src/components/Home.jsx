import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Hero from './Hero';

const Home = () => {
  const [userName, setUserName] = useState('');
  const [topic, setTopic] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const formRef = useRef(null);

  useEffect(() => {
    const suggestedTopic = searchParams.get('topic');
    if (suggestedTopic) {
      setTopic(suggestedTopic);
      // Smoothly scroll to form when a topic is pre-filled
      setTimeout(() => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
    }
  }, [searchParams]);

  const handleStart = (e) => {
    e.preventDefault();
    if (userName.trim() && topic.trim()) {
      navigate('/quiz', { state: { userName, topic } });
    }
  };

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <>
      {/* Hero + all landing sections */}
      <Hero onScrollToForm={scrollToForm} />

      {/* ─── QUIZ ENTRY FORM ─────────────────────────────────────────────── */}
      <section id="quiz-form" className="py-6 bg-body" ref={formRef}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-5">
              <div className="text-center mb-4">
                <span className="badge bg-warning bg-opacity-10 text-warning rounded-pill px-3 py-2 mb-3">
                  <i className="bi bi-pencil-fill me-1"></i>Start Now
                </span>
                <h2 className="display-6 fw-black mb-2">Launch Your Quiz</h2>
                <p className="text-muted">Enter your details below and begin your challenge instantly.</p>
              </div>

              <div className="form-glass-card rounded-4 p-4 p-md-5 shadow-lg">
                <form onSubmit={handleStart} noValidate>
                  <div className="mb-4">
                    <label className="form-label fw-semibold" htmlFor="userName">
                      <i className="bi bi-person-fill me-2 text-primary"></i>Your Name
                    </label>
                    <input
                      id="userName"
                      type="text"
                      className="form-control form-control-lg rounded-3"
                      placeholder="Enter your name…"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      required
                      autoComplete="name"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold" htmlFor="topic">
                      <i className="bi bi-search me-2 text-primary"></i>Quiz Topic
                    </label>
                    <input
                      id="topic"
                      type="text"
                      className="form-control form-control-lg rounded-3"
                      placeholder="E.g., Space, World War II, Python…"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      required
                    />
                    <div className="form-text mt-2">
                      <i className="bi bi-lightbulb me-1 text-warning"></i>
                      Any topic works — the AI generates questions in real time!
                    </div>
                  </div>

                  {/* Quick topic chips */}
                  <div className="mb-4">
                    <div className="d-flex flex-wrap gap-2">
                      {['Science','History','Sports','Technology'].map(t => (
                        <button
                          key={t}
                          type="button"
                          className={`btn btn-sm rounded-pill ${topic === t ? 'btn-primary' : 'btn-outline-secondary'}`}
                          onClick={() => setTopic(t)}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 rounded-3 fw-bold py-3"
                    disabled={!userName.trim() || !topic.trim()}
                  >
                    <i className="bi bi-play-circle-fill me-2"></i>Start Quiz Now
                    <i className="bi bi-arrow-right ms-2"></i>
                  </button>
                </form>
              </div>

              {/* Trust signals */}
              <div className="text-center mt-4 d-flex justify-content-center gap-4 flex-wrap">
                {[
                  { icon: 'bi-shield-fill-check', label: 'Free Forever', color: 'text-success' },
                  { icon: 'bi-lightning-fill', label: 'Instant Start', color: 'text-warning' },
                  { icon: 'bi-robot', label: 'AI Powered', color: 'text-primary' },
                ].map((t, i) => (
                  <div key={i} className="d-flex align-items-center gap-1 text-muted small">
                    <i className={`bi ${t.icon} ${t.color}`}></i>
                    <span>{t.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ──────────────────────────────────────────────────────── */}
      <footer className="py-5 bg-body-tertiary border-top mt-auto">
        <div className="container">
          <div className="row align-items-center">
            {/* Brand Section */}
            <div className="col-md-4 text-center text-md-start mb-4 mb-md-0">
              <div className="d-flex align-items-center gap-2 justify-content-center justify-content-md-start">
                <span className="brand-icon text-primary fs-5">
                  <i className="bi bi-shield-check"></i>
                </span>
                <span className="fw-black">QuizMaster<span className="text-primary">Pro</span></span>
              </div>
              <p className="text-muted small mt-1 mb-0">AI-powered technical assessment portal.</p>
            </div>

            {/* MODIFIED: Your Personal Copyright Section */}
            <div className="col-md-4 text-center mb-4 mb-md-0">
              <div className="copyright-box p-2 rounded-pill bg-body px-4 d-inline-block shadow-sm border">
                <span className="text-muted small fw-medium">
                  © {new Date().getFullYear()} All Rights Reserved to{' '}
                  <span className="text-primary fw-bold">@sumanthpinnam6113</span>
                </span>
              </div>
            </div>

            {/* Systems & Back to Top */}
            <div className="col-md-4 text-center text-md-end">
              <div className="d-flex flex-column align-items-center align-items-md-end gap-2">
                <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill">
                  <i className="bi bi-check-circle-fill me-1"></i>
                  Systems Operational
                </span>
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="btn btn-link btn-sm text-decoration-none text-muted p-0"
                >
                  Back to top <i className="bi bi-arrow-up-short"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;
