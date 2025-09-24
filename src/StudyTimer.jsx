import React, { useState, useEffect } from 'react';

function StudyTimer() {
  // State to hold the time in seconds
  const [time, setTime] = useState(0);
  // State to check if the timer is running
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      // 'setInterval' runs a function every 1000ms (1 second)
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }
    // Cleanup function to stop the interval when the component unmounts
    return () => clearInterval(interval);
  }, [isRunning]); // This effect re-runs whenever 'isRunning' changes

  // Function to format the time from seconds to HH:MM:SS
  const formatTime = () => {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(
      seconds
    ).padStart(2, '0')}`;
  };

  return (
    <div className="study-timer">
      <h2>Study Tracker</h2>
      <div className="time-display">{formatTime()}</div>
      <div className="timer-controls">
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button onClick={() => setTime(0)}>Reset</button>
      </div>
    </div>
  );
}

export default StudyTimer;