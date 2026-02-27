import React, { useState } from 'react';

/**
 * Project 4: To-Do List (v1)
 * Concepts: Arrays in State, .map(), Immutability, Unique Keys
 */
const ToDo = () => {
  // 1. State for the list of tasks (An array)
  // Each task will be { id: Date.now(), text: '...', completed: false }
  const [tasks, setTasks] = useState([]);

  // 2. State for the input field
  const [inputValue, setInputValue] = useState('');

  // 3. Adding a Task (Immutability condition!)
  const addTask = () => {
    if (inputValue.trim() === '') return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };

    // IMPORTANT: We use [...tasks] to create a NEW array.
    // React won't realize state changed if you just push to the old array.
    setTasks([...tasks, newTask]);
    setInputValue(''); // Clear input
  };

  // 4. Removing a Task
  const removeTask = (id) => {
    // Condition: Only keep tasks that DON'T match this ID
    const updatedTasks = tasks.filter(task => task.id !== id);
    setTasks(updatedTasks);
  };

  // 5. Toggling Task Status (Nested update condition)
  const toggleTask = (id) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === id) {
        // Condition: Flip the boolean value
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Project 4: To-Do List</h2>

      <div style={styles.inputGroup}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
          style={styles.input}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
        />
        <button onClick={addTask} style={styles.addButton}>Add</button>
      </div>

      <div style={styles.listContainer}>
        {tasks.length === 0 ? (
          <p style={styles.empty}>No tasks yet. Add one above! ↑</p>
        ) : (
          <ul style={styles.list}>
            {tasks.map((task) => (
              <li key={task.id} style={styles.listItem}>
                <span
                  onClick={() => toggleTask(task.id)}
                  style={{
                    ...styles.taskText,
                    textDecoration: task.completed ? 'line-through' : 'none',
                    color: task.completed ? '#aaa' : '#333'
                  }}
                >
                  {task.completed ? '✓ ' : '○ '}
                  {task.text}
                </span>
                <button
                  onClick={() => removeTask(task.id)}
                  style={styles.deleteButton}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={styles.stats}>
        Total: {tasks.length} | Completed: {tasks.filter(t => t.completed).length}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    background: '#f9f9f9',
    borderRadius: '16px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    maxWidth: '500px',
    margin: '20px auto',
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '20px',
  },
  inputGroup: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
  },
  input: {
    flex: 1,
    padding: '12px',
    borderRadius: '8px',
    border: '2px solid #ddd',
    fontSize: '1rem',
  },
  addButton: {
    padding: '10px 20px',
    background: '#646cff',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  listContainer: {
    minHeight: '100px',
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    fontStyle: 'italic',
  },
  list: {
    listStyle: 'none',
    padding: 0,
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'white',
    padding: '12px 15px',
    borderRadius: '8px',
    marginBottom: '10px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.03)',
  },
  taskText: {
    flex: 1,
    cursor: 'pointer',
    fontSize: '1.1rem',
  },
  deleteButton: {
    background: '#ffefef',
    color: '#ff4b4b',
    border: '1px solid #ffcccc',
    padding: '5px 10px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.8rem',
  },
  stats: {
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '1px solid #eee',
    fontSize: '0.9rem',
    color: '#666',
    textAlign: 'center',
  }
};

export default ToDo;
