import './Todo.css'

function Todo({ todo }) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
        <input 
          type="checkbox" 
          checked={todo.completed} 
          readOnly 
        />
        <p className={`todo-text ${todo.completed ? 'completed' : ''}`}>
          {todo.text}
        </p> 
        <button className="delete-btn">Delete</button>
    </div>
  )
}

export default Todo