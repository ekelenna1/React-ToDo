import './Todo.css'

function Todo({ todo, deleteTodo, toggleComplete }) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
        <input 
          type="checkbox" 
          checked={todo.completed} 
          onChange={() => toggleComplete(todo)} 
        />
        <p className={`todo-text ${todo.completed ? 'completed' : ''}`}>
          {todo.text}
        </p> 

        <button 
            className="delete-btn" 
            onClick={() => deleteTodo(todo.id)}
        >
            Delete
        </button>
    </div>
  )
}

export default Todo