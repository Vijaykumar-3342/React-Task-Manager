import React, { useState, useEffect } from 'react';

export default function App() {
  // 1. State Management & LocalStorage Initialization
  // We use lazy initialization to only read from LocalStorage on the first render
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      return JSON.parse(savedTasks);
    }
    return [];
  });

  const [newTaskText, setNewTaskText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  // 2. Lifecycle Management for Data Persistence
  // Every time 'tasks' changes, we sync it to LocalStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // --- CRUD OPERATIONS ---

  // CREATE: Add a new task
  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;

    const newTask = {
      id: crypto.randomUUID(), // Generates a unique ID
      text: newTaskText.trim(),
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setNewTaskText('');
  };

  // READ: Rendered directly in the JSX below

  // UPDATE: Toggle completion status
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // UPDATE: Start editing a task
  const startEditing = (task) => {
    setEditingId(task.id);
    setEditingText(task.text);
  };

  // UPDATE: Save the edited text
  const saveEdit = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: editingText.trim() } : task
      )
    );
    setEditingId(null);
    setEditingText('');
  };

  // DELETE: Remove a task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md overflow-hidden">
        
        {/* Header */}
        <div className="bg-blue-600 p-6 text-white">
          <h1 className="text-2xl font-bold tracking-wide">Task Manager</h1>
          <p className="text-blue-200 text-sm mt-1">Organize your workflow</p>
        </div>

        <div className="p-6">
          {/* Add Task Form */}
          <form onSubmit={addTask} className="flex gap-2 mb-6">
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="What needs to be done?"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
            <button
              type="submit"
              disabled={!newTaskText.trim()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200 font-medium"
            >
              Add
            </button>
          </form>

          {/* Task List */}
          <ul className="space-y-3">
            {tasks.length === 0 ? (
              <li className="text-center text-gray-500 py-4 italic">
                No tasks yet. Add one above!
              </li>
            ) : (
              tasks.map((task) => (
                <li
                  key={task.id}
                  className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-200 ${
                    task.completed ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-200 shadow-sm hover:shadow-md'
                  }`}
                >
                  {/* Left Side: Checkbox and Text */}
                  <div className="flex items-center gap-3 flex-1 overflow-hidden">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleComplete(task.id)}
                      className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                    />
                    
                    {editingId === task.id ? (
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && saveEdit(task.id)}
                        autoFocus
                        className="flex-1 px-2 py-1 border-b-2 border-blue-500 focus:outline-none bg-transparent"
                      />
                    ) : (
                      <span
                        className={`truncate transition-all duration-300 ${
                          task.completed ? 'text-gray-400 line-through' : 'text-gray-800 font-medium'
                        }`}
                      >
                        {task.text}
                      </span>
                    )}
                  </div>

                  {/* Right Side: Actions */}
                  <div className="flex items-center gap-2 ml-4">
                    {editingId === task.id ? (
                      <button
                        onClick={() => saveEdit(task.id)}
                        className="text-sm px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => startEditing(task)}
                        className="text-sm px-2 py-1 text-gray-500 hover:text-blue-600 transition"
                        title="Edit Task"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                      </button>
                    )}
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-sm px-2 py-1 text-gray-500 hover:text-red-600 transition"
                      title="Delete Task"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
        
        {/* Footer Stats */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex justify-between text-sm text-gray-500">
          <span>Total: {tasks.length}</span>
          <span>Completed: {tasks.filter(t => t.completed).length}</span>
        </div>
      </div>
    </div>
  );
}