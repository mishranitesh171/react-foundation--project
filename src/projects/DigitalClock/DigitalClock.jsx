import React, { useState, useEffect } from 'react';

/**
 * Project 3: Digital Clock
 * Concepts: useEffect, setInterval, Side Effects, Component Lifecycle
 */
const DigitalClock = () => {
  // 1. State for storing the current time
  const [time, setTime] = useState(new Date());
  // 2. Extra state to show condition: 12h vs 24h format
  const [is24Hour, setIs24Hour] = useState(false);

  // 3. useEffect: Managing the "Side Effect" (the interval)
  useEffect(() => {
    // This code runs when the component "Mounts" (appears)
    const intervalId = setInterval(() => {
      setTime(new Date()); // Update time every 1000ms (1 second)
    }, 1000);

    // 4. CLEANUP: This is crucial!
    // This runs when the component "Unmounts" (disappears)
    return () => {
      clearInterval(intervalId);
      console.log('Clock stopped, interval cleared.');
    };
  }, []); // Empty array [] means "run only once on start"

  // 5. Helper function to format time based on condition
  const formatTime = () => {
    let hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    if (!is24Hour) {
      hours = hours % 12 || 12;
    }

    // Add leading zeros: 05:01:09 instead of 5:1:9
    const fH = String(hours).padStart(2, '0');
    const fM = String(minutes).padStart(2, '0');
    const fS = String(seconds).padStart(2, '0');

    return `${fH}:${fM}:${fS} ${!is24Hour ? ampm : ''}`;
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Project 3: Digital Clock</h2>

      <div style={styles.clockBody}>
        <div style={styles.timeText}>{formatTime()}</div>
        <div style={styles.dateText}>{time.toLocaleDateString()}</div>
      </div>

      <div style={styles.controls}>
        <button
          onClick={() => setIs24Hour(!is24Hour)}
          style={styles.toggleButton}
        >
          Switch to {is24Hour ? '12-Hour' : '24-Hour'} Format
        </button>
      </div>

      <p style={styles.lesson}>
        Lesson: Time updates every second using <code>useEffect</code>.
      </p>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    textAlign: 'center',
    background: '#1a1a1a', // Dark theme for clock
    color: '#00ffcc',      // Neon text
    borderRadius: '16px',
    boxShadow: '0 0 40px rgba(0,255,204,0.2)',
    maxWidth: '500px',
    margin: '20px auto',
    fontFamily: 'Courier New, monospace',
  },
  title: {
    marginBottom: '20px',
    fontSize: '1.2rem',
    color: '#fff',
    letterSpacing: '2px',
  },
  clockBody: {
    background: '#000',
    padding: '30px',
    borderRadius: '12px',
    border: '2px solid #333',
    marginBottom: '20px',
  },
  timeText: {
    fontSize: '3.5rem',
    fontWeight: 'bold',
  },
  dateText: {
    marginTop: '10px',
    color: '#888',
    fontSize: '1rem',
  },
  controls: {
    marginTop: '20px',
  },
  toggleButton: {
    padding: '10px 20px',
    background: 'transparent',
    color: '#00ffcc',
    border: '1px solid #00ffcc',
    borderRadius: '8px',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.3s',
  },
  lesson: {
    marginTop: '20px',
    fontSize: '0.8rem',
    color: '#555',
  }
};

export default DigitalClock;
