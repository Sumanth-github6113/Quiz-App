import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import FlipCard from './FlipCard';

const Quiz = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { userName, topic } = location.state || { userName: 'Guest', topic: 'General' };
  
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
useEffect(() => {
    if (!location.state) {
      navigate('/');
      return;
    }

    const fetchQuestions = async () => {
      setLoading(true);
      setError('');
      
      // CORRECT
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        setError('API Key is missing. Please add VITE_GEMINI_API_KEY to your .env file.');
        setLoading(false);
        return;
      }

      const prompt = `Generate exactly 5 multiple-choice questions about the topic: "${topic}". 
      Return strictly a JSON array of objects. Do not include any other text, markdown formatting, or explanations.
      Format exactly like this:
      [
        {"q": "Question string?", "options": ["Option A", "Option B", "Option C", "Option D"], "answer": "Exact string of correct option"}
      ]`;

      try {
        // Replace your old fetch line with this exactly:
// Replace your existing fetch call with this exactly:
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST', // <--- This is the crucial line that was missing
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        });

        const data = await response.json();
        
        // NEW: Check if Google sent back an error (like an invalid API key)
        if (!response.ok) {
          throw new Error(`API Error: ${data.error?.message || 'Unknown Google error'}`);
        }

        // NEW: Check if candidates exist to prevent crashes
        if (!data.candidates || data.candidates.length === 0) {
          throw new Error('The AI did not return a valid response format.');
        }

        let textResponse = data.candidates[0].content.parts[0].text;
        textResponse = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();

        const parsedQuestions = JSON.parse(textResponse);
        setQuestions(parsedQuestions);
        
      } catch (err) {
        console.error("Full Error Details:", err);
        // NEW: Display the exact error message on the screen
        setError(`Error: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [location, navigate, topic]);

  const handleNext = (selectedOption) => {
    let newScore = score;
    // Check if the answer matches the correct answer from the API
    if (selectedOption === questions[currentIndex].answer) {
      newScore += 1;
      setScore(newScore);
    }

    if (currentIndex < 4) {
      setCurrentIndex(prev => prev + 1);
    } else {
      navigate('/result', { state: { userName, topic, score: newScore } });
    }
  };

  // Modern Loading Screen matching your Glassmorphism theme
  if (loading) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <div className="spinner-border text-warning mb-3" style={{ width: '3rem', height: '3rem' }} role="status"></div>
        <h3 className="text-white fw-bold" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
          Generating real-time questions for "{topic}"...
        </h3>
      </div>
    );
  }

  // Error Screen if the API fails
  if (error) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center text-center" style={{ minHeight: '60vh' }}>
        <div className="card shadow-lg p-5 rounded-4" style={{ backgroundColor: 'rgba(255, 0, 0, 0.2)', backdropFilter: 'blur(10px)', color: 'white', border: '1px solid rgba(255,0,0,0.5)' }}>
          <h3 className="fw-bold mb-3">Oops!</h3>
          <p className="fs-5">{error}</p>
          <button className="btn btn-warning mt-3 fw-bold" onClick={() => navigate('/')}>Return Home</button>
        </div>
      </div>
    );
  }

  // Render the Quiz
  return (
    <div className="row justify-content-center mt-3">
      <div className="col-md-8 col-lg-6">
        <h3 className="text-center mb-4 fw-bold text-white" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
          Topic: <span style={{ color: '#FFD700' }}>{topic}</span>
        </h3>
        
        <FlipCard 
          questions={questions} 
          currentIndex={currentIndex} 
          onNext={handleNext} 
        />
        
        <div className="text-center mt-4 text-white fw-bold fs-5" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}>
          Question {currentIndex + 1} of 5
        </div>
      </div>
    </div>
  );
};

export default Quiz;