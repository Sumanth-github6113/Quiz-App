import React, { useState, useEffect } from 'react';
import Timer from './Timer';

const SliderOption = ({ optionText, onConfirm, disabled }) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    setVal(0);
  }, [optionText]);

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
      <div className="slider-text">{optionText}</div>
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
    if (currentIndex !== displayIndex) {
      setIsFlipped(true);
      setTimeout(() => {
        setDisplayIndex(currentIndex);
        setIsFlipped(false);
        setLocked(false);
        setTimerKey(prev => prev + 1);
      }, 600);
    }
  }, [currentIndex, displayIndex]);

  const handleSelection = (selectedOption) => {
    setLocked(true);
    setTimeout(() => {
      onNext(selectedOption);
    }, 1000);
  };

  const handleTimeUp = () => {
    setLocked(true);
    onNext(null);
  };

  const currentQ = questions[displayIndex];
  const nextQ = questions[currentIndex];

  const renderCardContent = (qData) => {
    if (!qData) return null;
    return (
      <div className="card quiz-card shadow-lg p-4 h-100">
        <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2 quiz-card-divider">
          <h5 className="mb-0 quiz-card-title">
            <i className="bi bi-card-text me-2"></i>Exam Card
          </h5>
          <Timer key={timerKey} duration={15} onTimeUp={handleTimeUp} stop={locked} />
        </div>
        <h4 className="mb-4 quiz-card-question">
          {qData.q}
        </h4>
        <div>
          {qData.options.map((opt, idx) => (
            <SliderOption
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
