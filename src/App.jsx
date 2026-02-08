import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';

function App() {
  // Initialize state from LocalStorage if available
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      return JSON.parse(savedTodos);
    } else {
      return [];
    }
  });

  // Save to LocalStorage whenever 'todos' state changes
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add a new task
  const addTodo = (text) => {
    const newTodo = {
      id: crypto.randomUUID(), // Generates a unique ID
      text: text,
      completed: false
    };
    setTodos([newTodo, ...todos]);
  };

  // Toggle completion status
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete a task
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-md bg-gray-800 rounded-xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="p-6 bg-gray-700 border-b border-gray-600">
          <h1 className="text-3xl font-bold text-center">My Tasks</h1>
          <p className="text-center text-gray-400 mt-1">
            {todos.length === 0 
              ? "Relax! No tasks today." 
              : `${todos.filter(t => t.completed).length}/${todos.length} completed`}
          </p>
        </div>

        {/* Input Area */}
        <div className="p-6">
          <TodoForm addTodo={addTodo} />
          
          {/* List Area */}
          <div className="mt-4 space-y-2 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
            {todos.length === 0 && (
              <p className="text-center text-gray-500 mt-10">Start by adding a task above!</p>
            )}
            
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                task={todo}
                toggleComplete={toggleComplete}
                deleteTodo={deleteTodo}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App; 