import React, { useState } from 'react';

/**
 * Project 2: Color Picker
 * Concepts: Controlled Components, onChange, Input Handling
 */
const ColorPicker = () => {
  // 1. Single source of truth (State)
  const [color, setColor] = useState('#646cff');

  // 2. Event handler for input changes
  const handleColorChange = (event) => {
    // 'event.target.value' holds the data from the input field
    setColor(event.target.value);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Project 2: Color Picker</h2>

      {/* 3. The Preview Area controlled by state */}
      <div
        style={{
          ...styles.preview,
          backgroundColor: color
        }}
      >
        <span style={styles.hexText}>{color}</span>
      </div>

      <div style={styles.inputSection}>
        <label style={styles.label}>Select Color:</label>
        {/* 4. Controlled Input: 'value' is synced with 'color' state */}
        <input
          type="color"
          value={color}
          onChange={handleColorChange}
          style={styles.colorInput}
        />
      </div>

      <div style={styles.inputSection}>
        <label style={styles.label}>Type HEX Code:</label>
        {/* 5. Same state, different input type (text) */}
        <input
          type="text"
          value={color}
          onChange={handleColorChange}
          placeholder="#ffffff"
          style={styles.textInput}
        />
      </div>

      <div style={styles.buttonGroup}>
        <button onClick={() => setColor('#ff4b4b')} style={{ ...styles.preset, background: '#ff4b4b' }}>Red</button>
        <button onClick={() => setColor('#2ecc71')} style={{ ...styles.preset, background: '#2ecc71' }}>Green</button>
        <button onClick={() => setColor('#3498db')} style={{ ...styles.preset, background: '#3498db' }}>Blue</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    textAlign: 'center',
    background: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    maxWidth: '450px',
    margin: '20px auto',
  },
  title: {
    color: '#333',
    marginBottom: '30px',
  },
  preview: {
    width: '100%',
    height: '150px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '30px',
    transition: 'background-color 0.2s ease',
    border: '4px solid #f0f0f0',
  },
  hexText: {
    background: 'rgba(255,255,255,0.8)',
    padding: '5px 15px',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    color: '#333',
  },
  inputSection: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '15px',
    textAlign: 'left',
  },
  label: {
    fontWeight: 'bold',
    color: '#555',
  },
  colorInput: {
    width: '60px',
    height: '40px',
    border: 'none',
    cursor: 'pointer',
    background: 'none',
  },
  textInput: {
    padding: '8px 12px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '1rem',
    width: '120px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    marginTop: '20px',
  },
  preset: {
    width: '100%',
    padding: '8px',
    border: 'none',
    borderRadius: '6px',
    color: 'white',
    cursor: 'pointer',
    fontWeight: 'bold',
  }
};

export default ColorPicker;
