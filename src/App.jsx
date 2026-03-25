import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  //Load data from local storage (page load te)
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  //Save data to local storage (jadon tasks change hon)
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  //Add Tasks
  const addTask = () => {
    if (task.trim() === '') return;

    setTasks([...tasks, { text: task, completed: false }]);
    setTask('');
  };
  //Delete Task
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  // Complete Task
  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  return (
    <div>
      <h1>Todo App</h1>

      <input
        type="text"
        placeholder="Enter task..."
        value={typeof task === 'string' ? task : ''}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((t, index) => (
          <li
            key={index}
            style={{
              textDecoration: t.completed ? 'line-through' : 'none',
            }}
          >
            {t.text}

            {/* Complete */}
            <button onClick={() => toggleComplete(index)}>
              {t.completed ? 'Undo' : 'Done'}
            </button>
            <button onClick={() => deleteTask(index)}>Delete</button>
            {/* Delete */}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
