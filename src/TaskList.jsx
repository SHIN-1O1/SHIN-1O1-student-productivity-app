import React, { useState, useEffect } from 'react';

function TaskList() {
  // --- STATE MANAGEMENT ---

  // 1. ADVANCED: Load tasks from localStorage when the app starts.
  // The function inside useState runs only on the initial render.
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    // If there are tasks saved, parse them, otherwise return an empty array.
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // State for the main input field
  const [inputValue, setInputValue] = useState('');
  // State for the new due date input
  const [dueDate, setDueDate] = useState('');
  // State for the new priority dropdown
  const [priority, setPriority] = useState('Medium');

  // State to track which task is currently being edited
  const [editingTaskId, setEditingTaskId] = useState(null);
  // State to hold the text of the task being edited
  const [editingText, setEditingText] = useState('');

  // --- DATA PERSISTENCE ---

  // 2. ADVANCED: Save tasks to localStorage whenever the 'tasks' state changes.
  // This useEffect hook runs every time the `tasks` array is modified.
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // --- HANDLER FUNCTIONS ---

  const handleAddTask = () => {
    if (inputValue.trim() === '') {
      alert('Please enter a task!');
      return;
    }

    // 3. ADVANCED: Create a new task object with more properties.
    const newTask = {
      id: Date.now(),
      text: inputValue,
      isCompleted: false,
      dueDate: dueDate,
      priority: priority,
    };

    setTasks([...tasks, newTask]);

    // Reset input fields
    setInputValue('');
    setDueDate('');
    setPriority('Medium');
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const handleToggleComplete = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  };

  // 4. ADVANCED: Functions to handle editing a task.
  const handleStartEdit = (task) => {
    setEditingTaskId(task.id);
    setEditingText(task.text);
  };

  const handleSaveEdit = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, text: editingText } : task
      )
    );
    // Exit editing mode
    setEditingTaskId(null);
    setEditingText('');
  };

  // --- HELPER FUNCTION ---

  // 5. ADVANCED: A helper function to add CSS classes based on task properties.
  const getTaskClassName = (task) => {
    let className = `priority-${task.priority.toLowerCase()}`;
    if (task.isCompleted) {
      className += ' completed';
    } else if (task.dueDate && new Date(task.dueDate) < new Date().setHours(0, 0, 0, 0)) {
      // Check if the due date is in the past
      className += ' overdue';
    }
    return className;
  };

  return (
    <div className="task-manager">
      <h2>My Academic Tasks</h2>
      <div className="input-area advanced-input">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="e.g., Chapter 5 Quantum Physics"
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="High">High Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="Low">Low Priority</option>
        </select>
        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <ul className="tasks">
        {tasks.map((task) => (
          <li key={task.id} className={getTaskClassName(task)}>
            <div className="task-content">
              <input
                type="checkbox"
                checked={task.isCompleted}
                onChange={() => handleToggleComplete(task.id)}
                className="task-checkbox"
              />
              {editingTaskId === task.id ? (
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onBlur={() => handleSaveEdit(task.id)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit(task.id)}
                  autoFocus
                  className="edit-input"
                />
              ) : (
                <span onDoubleClick={() => handleStartEdit(task)}>{task.text}</span>
              )}
            </div>
            <div className="task-details">
              {task.dueDate && <span className="due-date">Due: {task.dueDate}</span>}
              <button className="delete-btn" onClick={() => handleDeleteTask(task.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;