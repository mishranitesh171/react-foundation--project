import React, { useState } from 'react';
import Counter from './projects/Counter/Counter';
import ColorPicker from './projects/ColorPicker/ColorPicker';
import DigitalClock from './projects/DigitalClock/DigitalClock';
import ToDo from './projects/ToDo/ToDo';
import BMICalculator from './projects/BMICalculator/BMICalculator';
import './App.css';

function App() {
  const [activeProject, setActiveProject] = useState('Counter');

  const renderProject = () => {
    switch (activeProject) {
      case 'Counter': return <Counter />;
      case 'ColorPicker': return <ColorPicker />;
      case 'DigitalClock': return <DigitalClock />;
      case 'ToDo': return <ToDo />;
      case 'BMICalculator': return <BMICalculator />;
      default: return <Counter />;
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>React Foundation Projects</h1>
        <p>Learn React concepts through hands-on building</p>
      </header>

      <nav className="project-nav">
        {['Counter', 'ColorPicker', 'DigitalClock', 'ToDo', 'BMICalculator'].map((name) => (
          <button
            key={name}
            onClick={() => setActiveProject(name)}
            className={activeProject === name ? 'active' : ''}
          >
            {name}
          </button>
        ))}
      </nav>

      <main className="project-view">
        {renderProject()}
      </main>

      <footer className="app-footer">
        <p>Check the <code>Docs.md</code> in each project folder for full concept explanations!</p>
      </footer>
    </div>
  );
}

export default App;
