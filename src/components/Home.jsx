import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

// Notice the folder path is now just './images/background.png'
import bgImage from './images/background.png';


// ... rest of your code

const Home = () => {
  const [userName, setUserName] = useState('');
  const [topic, setTopic] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const suggestedTopic = searchParams.get('topic');
    if (suggestedTopic) {
      setTopic(suggestedTopic);
    }
  }, [searchParams]);

  const handleStart = (e) => {
    e.preventDefault();
    if (userName.trim() && topic.trim()) {
      navigate('/quiz', { state: { userName, topic } });
    }
  };

  // REPLACE THE ENTIRE EXISTING return (...) BLOCK WITH THIS:
  // --- REPLACE THE ENTIRE EXISTING return (...) BLOCK IN src/components/Home.jsx WITH THIS ---
  // --- REPLACE THE ENTIRE return (...) BLOCK WITH THIS ---
  return (
    <>
      {/* --- Full Page Background Image --- */}
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          zIndex: -1 // Keeps the image behind all your content
        }}
      >
        {/* Dark overlay to ensure your text and form stay readable against the background */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.6)' }}></div>
      </div>

      {/* --- Main Content --- */}
      <div className="container py-5" style={{ minHeight: '90vh' }}>
        
        {/* Header Section */}
        <div className="text-center mb-5 mt-4">
          <h1 
            className="display-3 fw-bold mb-3" 
            style={{ 
              color: '#FFD700', 
              fontFamily: "'Trebuchet MS', 'Lucida Sans Unicode', Arial, sans-serif",
              textShadow: '2px 4px 10px rgba(0,0,0,0.5)'
            }}
          >
            Master Your Topic
          </h1>
          <p className="lead text-white fs-4 px-md-5" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}>
            Ready to test your knowledge? Join our interactive quiz platform. 
            Select your favorite subject, beat the timer, and track your scores!
          </p>
        </div>

        {/* Form Card Section */}
        {/* --- REPLACEMENT FOR THE CARD SECTION --- */}
            {/* --- GLASSMORPHISM HOME CARD --- */}
            <div 
              className="card shadow-lg p-4 rounded-4" 
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.1)', // Highly transparent white
                backdropFilter: 'blur(15px)',                // Frosted glass blur effect
                WebkitBackdropFilter: 'blur(15px)',          // Safari support
                border: '1px solid rgba(255, 255, 255, 0.3)', // Subtle glowing edge
                color: '#ffffff' 
              }} 
            >
              <h2 className="text-center mb-4 fw-bold" style={{ color: '#FFD700', textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}>Exam Entry</h2>
              <form onSubmit={handleStart}>
                <div className="mb-3">
                  <label className="form-label fw-bold text-white">User Name</label>
                  <input 
                    type="text" 
                    className="form-control form-control-lg shadow-none" 
                    placeholder="Enter your name" 
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                    style={{ 
                      backgroundColor: 'rgba(0, 0, 0, 0.4)', // Dark transparent inputs
                      color: 'white', 
                      border: '1px solid rgba(255, 255, 255, 0.2)' 
                    }}
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label fw-bold text-white">Interested Topic</label>
                  <input 
                    type="text" 
                    className="form-control form-control-lg shadow-none" 
                    placeholder="E.g., Science, History..." 
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    required
                    style={{ 
                      backgroundColor: 'rgba(0, 0, 0, 0.4)', 
                      color: 'white', 
                      border: '1px solid rgba(255, 255, 255, 0.2)' 
                    }}
                  />
                </div>
                <button 
                  type="submit" 
                  className="btn w-100 fw-bold fs-5 py-2 shadow" 
                  style={{ 
                    backgroundColor: '#FFD700', // Gold button to match title
                    color: '#000',
                    border: 'none',
                    transition: '0.3s'
                  }}
                >
                  Start Quiz
                </button>
              </form>
            </div>
            {/* --- END GLASSMORPHISM HOME CARD --- */}
      </div>
    </>
  );

};

export default Home;