import React, { useState, useEffect } from 'react';

const Timer = ({ duration, onTimeUp, stop }) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  // Play Beep sound using Web Audio API
  const playBeep = () => {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(600, audioCtx.currentTime); // Frequency
    oscillator.connect(audioCtx.destination);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.3); // Play for 300ms
  };

  useEffect(() => {
    if (stop) return;

    if (timeLeft === 0) {
      onTimeUp();
      return;
    }

    if (timeLeft === 5) {
      playBeep();
    }

    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, stop, onTimeUp]);

  const colorClass = timeLeft <= 5 ? 'text-danger' : 'text-success';

  return (
    <div className={`fw-bold fs-5 ${colorClass}`}>
      ⏱ {timeLeft}s
    </div>
  );
};

export default Timer;