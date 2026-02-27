import React, { useState } from 'react';

/**
 * Project 1: Simple Counter
 * Concepts: useState, Event Handling (onClick)
 */
const Counter = () => {
  // 1. Defining State
  // 'count' is the value, 'setCount' is the function to change it.
  const [count, setCount] = useState(0);

  // 2. Event Handlers
  const handleIncrement = () => {
    // Basic way to update state
    setCount(count + 1);
  };

  const handleDecrement = () => {
    // Conditional logic - don't go below 0 (a condition!)
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  // 3. Functional Update (Advanced condition)
  const handlePlusFive = () => {
    // If you call setCount multiple times, use the function version!
    // This ensures you are always working with the latest state.
    setCount(prev => prev + 5);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Project 1: Simple Counter</h2>
      
      <div style={styles.countDisplay}>
        <span style={styles.countText}>{count}</span>
      </div>

      <div style={styles.buttonGroup}>
        <button onClick={handleDecrement} style={styles.button}>- Decrement</button>
        <button onClick={handleReset} style={styles.buttonSecondary}>Reset</button>
        <button onClick={handleIncrement} style={styles.button}>+ Increment</button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <button onClick={handlePlusFive} style={styles.buttonAccent}>+ 5 (Functional Update)</button>
      </div>

      <p style={styles.info}>
        *Decrement is disabled if count is 0.
      </p>
    </div>
  );
};

// Simple inline styles for clarity
const styles = {
  container: {
    padding: '40px',
    textAlign: 'center',
    background: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    maxWidth: '400px',
    margin: '20px auto',
  },
  title: {
    color: '#333',
    marginBottom: '20px',
    fontSize: '1.5rem',
  },
  countDisplay: {
    padding: '20px',
    fontSize: '4rem',
    fontWeight: 'bold',
    color: '#646cff',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    marginTop: '20px',
  },
  button: {
    padding: '10px 20px',
    fontSize: '1rem',
    cursor: 'pointer',
    backgroundColor: '#646cff',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    transition: 'background 0.3s',
  },
  buttonSecondary: {
    padding: '10px 20px',
    fontSize: '1rem',
    cursor: 'pointer',
    backgroundColor: '#ff4b4b',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
  },
  buttonAccent: {
    padding: '10px 20px',
    fontSize: '1rem',
    cursor: 'pointer',
    backgroundColor: '#2ecc71',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
  },
  info: {
    marginTop: '20px',
    fontSize: '0.8rem',
    color: '#666',
    fontStyle: 'italic',
  }
};

export default Counter;
