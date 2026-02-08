function TodoItem({ task, toggleComplete, deleteTodo }) {
  return (
    <div className="flex justify-between items-center bg-gray-800 p-3 mb-2 rounded-lg shadow-md hover:bg-gray-750 transition duration-200">
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => toggleComplete(task.id)}>
        {/* Custom Checkbox UI */}
        <div className={`w-5 h-5 border-2 rounded flex items-center justify-center 
          ${task.completed ? 'bg-green-500 border-green-500' : 'border-gray-500'}`}>
          {task.completed && (
            <svg className="w-3 h-3 text-white fill-current" viewBox="0 0 20 20">
              <path d="M0 11l2-2 5 5L18 3l2 2L7 18z" />
            </svg>
          )}
        </div>
        
        <p className={`text-lg ${task.completed ? 'line-through text-gray-500' : 'text-white'}`}>
          {task.text}
        </p>
      </div>

      <button
        onClick={() => deleteTodo(task.id)}
        className="text-red-400 hover:text-red-600 transition duration-200 p-1"
        aria-label="Delete Task"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}

export default TodoItem;