import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  const handleTopicClick = (topic) => {
    navigate(`/?topic=${encodeURIComponent(topic)}`);
    const menu = document.getElementById('navbarMenu');
    if (menu && menu.classList.contains('show')) {
      menu.classList.remove('show');
    }
  };

  const isHome = location.pathname === '/';

  const handleStartQuizClick = (e) => {
    e.preventDefault();
    if (isHome) {
      const formElement = document.getElementById('quiz-form');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      navigate('/');
      setTimeout(() => {
        const formElement = document.getElementById('quiz-form');
        if (formElement) {
          formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  };

  const topics = ['Science', 'History', 'Technology', 'Sports', 'Geography', 'Mathematics'];

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top transition-nav ${scrolled || !isHome ? 'navbar-scrolled' : 'navbar-transparent'}`}
    >
      <div className="container">
        {/* --- LOGO SECTION --- */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <div className="logo-wrapper position-relative d-flex align-items-center justify-content-center" 
               style={{ width: '40px', height: '40px', background: 'rgba(var(--bs-primary-rgb), 0.1)', borderRadius: '10px' }}>
            {/* New Icon: shield-check fits the Cyber Security theme */}
            <i className="bi bi-shield-check text-primary fs-3"></i>
            <div className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.5rem' }}>
              PRO
            </div>
          </div>
          <span className="fw-black fs-4 tracking-tight ms-2">
            QuizMaster<span className="text-primary">Pro</span>
          </span>
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-medium">
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle px-3" href="#" data-bs-toggle="dropdown">
                Browse Topics
              </a>
              <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 rounded-4 mt-2">
                {topics.map(t => (
                  <li key={t}>
                    <button className="dropdown-item" onClick={() => handleTopicClick(t)}>
                      <i className="bi bi-chevron-right me-1 small"></i>{t}
                    </button>
                  </li>
                ))}
              </ul>
            </li>
            <li className="nav-item">
              <a className="nav-link px-3" href="#features">
                <i className="bi bi-stars me-1"></i>Features
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link px-3" href="#how-it-works">
                <i className="bi bi-question-circle me-1"></i>How It Works
              </a>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2">
            <button
              className="btn btn-sm btn-outline-secondary rounded-circle theme-toggle"
              onClick={toggleTheme}
            >
              <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-fill'}`}></i>
            </button>

            <button 
              onClick={handleStartQuizClick} 
              className="btn btn-primary btn-sm px-4 rounded-pill fw-bold shadow-sm"
            >
              <i className="bi bi-play-fill me-1"></i>Start Quiz
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;