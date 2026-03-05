import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import FlipCard from './FlipCard';
import { getMockQuestions } from '../data/mockQuestions';

const Quiz = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { userName, topic } = location.state || { userName: 'Guest', topic: 'General' };

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userHistory, setUserHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      setError('');
      
      const apiKey = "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";

      const prompt = `Generate a 5-question multiple choice quiz about "${topic}". 
      Return ONLY a JSON array of objects with this structure:
      [{"q": "Question", "options": ["A", "B", "C", "D"], "answer": "Correct String", "explanation": "Why it is correct"}]
      Do not include any markdown or backticks.`;

      try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            "HTTP-Referer": "http://localhost:5173", // Required by OpenRouter
            "X-Title": "AI Quiz App"
          },
          body: JSON.stringify({
            "model": "google/gemini-2.0-flash-001", // High performance model
            "messages": [
              { "role": "user", "content": prompt }
            ],
            "response_format": { "type": "json_object" } // Ensures clean JSON
          })
        });

        const data = await response.json();
        
        if (data.error) throw new Error(data.error.message);

        const content = data.choices[0].message.content;
        const parsedData = JSON.parse(content);

        // Handle cases where the AI wraps the array in an object like { "questions": [...] }
        const finalQuestions = Array.isArray(parsedData) ? parsedData : parsedData.questions;
        
        setQuestions(finalQuestions);
      } catch (err) {
        console.error("OpenRouter Error:", err);
        setError("AI failed. Using backup questions.");
        setQuestions(getMockQuestions(topic));
      } finally {
        setLoading(false);
      }
    };

    if (location.state) fetchQuestions();
    else navigate('/');
  }, [topic, location.state, navigate]);

  const handleNext = (selectedOption) => {
    const currentQ = questions[currentIndex];
    const isCorrect = selectedOption === currentQ.answer;

    const historyEntry = {
      question: currentQ.q,
      options: currentQ.options,
      correctAnswer: currentQ.answer,
      userSelection: selectedOption,
      isCorrect: isCorrect,
      explanation: currentQ.explanation
    };
    
    setUserHistory(prev => [...prev, historyEntry]);
    if (isCorrect) setScore(prev => prev + 1);

    if (currentIndex < questions.length - 1) {
      setIndex(prev => prev + 1);
    } else {
      navigate('/result', { 
        state: { userName, topic, score: isCorrect ? score + 1 : score, history: [...userHistory, historyEntry] } 
      });
    }
  };

  if (loading) return (
    <div className="min-vh-100 d-flex flex-column align-items-center justify-content-center bg-body">
      <div className="spinner-border text-primary mb-3"></div>
      <h4 className="fw-black">Querying AI for: {topic}...</h4>
    </div>
  );

  return (
    <div className="quiz-container min-vh-100 py-5 bg-body">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <span className="badge bg-primary rounded-pill px-3 py-2">{topic}</span>
              <div className="fw-bold">Question {currentIndex + 1}/5</div>
            </div>
            <FlipCard questions={questions} currentIndex={currentIndex} onNext={handleNext} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;