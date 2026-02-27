import React, { useState } from 'react';

/**
 * Project 5: BMI Calculator
 * Concepts: Form Submission, Input Validation, Derived State, Conditional Rendering
 */
const BMICalculator = () => {
  // 1. Separate State for inputs
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');

  // 2. State for the result
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState('');

  // 3. Logic to calculate (Condition: Check if fields are empty)
  const calculateBMI = (e) => {
    // Condition: Prevent default page reload
    e.preventDefault();

    if (!weight || !height) {
      alert('Please enter weight and height!');
      return;
    }

    // Calculation logic
    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
    setBmi(bmiValue);

    // Condition: Interpret the results
    if (bmiValue < 18.5) {
      setMessage('You are Underweight');
    } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      setMessage('You have a Healthy Weight');
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      setMessage('You are Overweight');
    } else {
      setMessage('Obese');
    }
  };

  const reload = () => {
    setWeight('');
    setHeight('');
    setBmi(null);
    setMessage('');
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Project 5: BMI Calculator</h2>

      <form onSubmit={calculateBMI} style={styles.form}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Weight (kg)</label>
          <input
            type="number"
            placeholder="e.g. 70"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Height (cm)</label>
          <input
            type="number"
            placeholder="e.g. 175"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.buttonGroup}>
          <button type="submit" style={styles.submitBtn}>Submit</button>
          <button type="button" onClick={reload} style={styles.reloadBtn}>Reload</button>
        </div>
      </form>

      {/* 4. Conditional Rendering: Only show result if BMI is calculated */}
      {bmi && (
        <div style={styles.result}>
          <h3>Your BMI is: {bmi}</h3>
          <p style={{
            ...styles.message,
            color: message.includes('Healthy') ? '#2ecc71' : '#e74c3c'
          }}>
            {message}
          </p>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    background: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    maxWidth: '400px',
    margin: '20px auto',
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '25px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontWeight: 'bold',
    color: '#555',
  },
  input: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '1rem',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginTop: '10px',
  },
  submitBtn: {
    flex: 2,
    padding: '12px',
    background: '#646cff',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  reloadBtn: {
    flex: 1,
    padding: '12px',
    background: '#f0f0f0',
    color: '#333',
    border: '1px solid #ccc',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  result: {
    marginTop: '30px',
    padding: '20px',
    background: '#f8f9ff',
    borderRadius: '12px',
    textAlign: 'center',
    border: '1px dashed #646cff',
  },
  message: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    marginTop: '5px',
  }
};

export default BMICalculator;
