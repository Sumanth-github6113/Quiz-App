import React, { useState, useEffect } from 'react';
import Timer from './Timer';

const SliderOption = ({ optionText, onConfirm, disabled }) => {
  const [val, setVal] = useState(0);

  const SliderOption = ({ optionText, onConfirm, disabled }) => {
  const [val, setVal] = useState(0);

  // --- ADD THIS NEW EFFECT ---
  // This forces the slider to snap back to 0 whenever a new question's text loads
  useEffect(() => {
    setVal(0);
  }, [optionText]);
  // ---------------------------

  const handleChange = (e) => {
    if (disabled) return;
    setVal(e.target.value);
  };

  const handleRelease = () => {
    if (disabled) return;
    if (val > 85) {
      setVal(100);
      onConfirm(optionText);
    } else {
      setVal(0);
    }
  };

  return (
    <div className="slider-container mb-3">
      <div className="slider-text text-white">{optionText}</div>
      <input 
        type="range" 
        min="0" 
        max="100" 
        value={disabled && val === 100 ? 100 : val} 
        onChange={handleChange} 
        onMouseUp={handleRelease} 
        onTouchEnd={handleRelease} 
        disabled={disabled}
        className="slider-input" 
      />
    </div>
  );
};

  const handleChange = (e) => {
    if (disabled) return;
    setVal(e.target.value);
  };

  const handleRelease = () => {
    if (disabled) return;
    if (val > 85) {
      setVal(100);
      onConfirm(optionText);
    } else {
      setVal(0);
    }
  };

  return (
    <div className="slider-container mb-3">
      <div className="slider-text text-white">{optionText}</div>
      <input 
        type="range" 
        min="0" 
        max="100" 
        value={disabled && val === 100 ? 100 : val} 
        onChange={handleChange} 
        onMouseUp={handleRelease} 
        onTouchEnd={handleRelease} 
        disabled={disabled}
        className="slider-input" 
      />
    </div>
  );
};

const FlipCard = ({ questions, currentIndex, onNext }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [displayIndex, setDisplayIndex] = useState(currentIndex);
  const [locked, setLocked] = useState(false);
  const [timerKey, setTimerKey] = useState(0);

  useEffect(() => {
    // When the parent says the question changed, trigger the flip animation
    if (currentIndex !== displayIndex) {
      setIsFlipped(true); // Flip to back
      
      // Wait for flip animation to finish (0.6s)
      setTimeout(() => {
        setDisplayIndex(currentIndex); // Update front content
        setIsFlipped(false); // Flip to front
        setLocked(false);
        setTimerKey(prev => prev + 1); // Reset timer
      }, 600);
    }
  }, [currentIndex, displayIndex]);

  const handleSelection = (selectedOption) => {
    setLocked(true);
    // Lock for 1 second, then move to next
    setTimeout(() => {
      onNext(selectedOption);
    }, 1000);
  };

  const handleTimeUp = () => {
    setLocked(true);
    onNext(null); // Time expired, wrong answer
  };

  const currentQ = questions[displayIndex];
  const nextQ = questions[currentIndex]; // Lives on the back side during transition

  const renderCardContent = (qData) => {
    if (!qData) return null;
    return (
      // Added glassmorphism inline styles here
      <div 
        className="card shadow-lg p-4 h-100 rounded-4"
        style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.1)', 
          backdropFilter: 'blur(15px)', 
          WebkitBackdropFilter: 'blur(15px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          color: '#ffffff', // Ensures text on the card is white
          minHeight: '400px' // Keeps the card height stable
        }}
      >
        <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2" style={{ borderColor: 'rgba(255,255,255,0.2) !important' }}>
          <h5 className="mb-0 fw-bold" style={{ color: '#FFD700' }}>Exam Card</h5>
          <Timer key={timerKey} duration={15} onTimeUp={handleTimeUp} stop={locked} />
        </div>
        <h4 className="mb-4 text-white" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
          {qData.q}
        </h4>
        <div>
          {qData.options.map((opt, idx) => (
            <SliderOption 
              // By adding the question text to the key, React creates brand new, reset sliders every time!
              key={`${qData.q}-${idx}`} 
              optionText={opt} 
              onConfirm={handleSelection} 
              disabled={locked} 
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="flip-scene">
      <div className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
        <div className="flip-card-front">
          {renderCardContent(currentQ)}
        </div>
        <div className="flip-card-back">
          {renderCardContent(nextQ)}
        </div>
      </div>
    </div>
  );
};

export default FlipCard;