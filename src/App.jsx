import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import Todo from './Todo';
import NewTodo from './NewTodo';

const API_URL = "https://cse2004.us/todos"; 
const API_KEY = "6a53a8-65fee9-2b1f32-2fb65b-f3dc8b"; 

axios.defaults.headers.common['x-api-key'] = API_KEY;

function App() {
  const [todos, setTodos] = useState([]);
  const [sortMethod, setSortMethod] = useState("date-desc"); 

  useEffect(() => {
    axios.get(API_URL)
      .then(response => {
        setTodos(response.data);
      })
      .catch(error => console.error("Error fetching data:", error));
  }, []); 

  function addTodo(text) {
    const newTodo = { text: text };
    axios.post(API_URL, newTodo)
      .then(response => {
        setTodos([response.data, ...todos]);
      })
      .catch(error => console.error("Error adding todo:", error));
  }

  function deleteTodo(id) {
    axios.delete(`${API_URL}/${id}`)
      .then(() => {
        setTodos(todos.filter(todo => todo.id !== id));
      })
      .catch(error => {
        if (error.response && error.response.status === 404) {
             setTodos(todos.filter(todo => todo.id !== id));
        } else {
             console.error("Error deleting todo:", error);
        }
      });
  }

  function toggleComplete(todo) {
    const updatedTodo = { ...todo, completed: !todo.completed };
    axios.put(`${API_URL}/${todo.id}`, updatedTodo)
      .then(response => {
        setTodos(todos.map(t => t.id === todo.id ? response.data : t));
      })
      .catch(error => console.error("Error updating todo:", error));
  }

  // sorting logic, looked this up some
  const sortedTodos = todos.slice().sort((a, b) => {
    switch (sortMethod) {
      case "date-asc":
        return a.created - b.created;
      case "date-desc":
        return b.created - a.created;
      case "az-asc":
        return a.text.localeCompare(b.text);
      case "az-desc":
        return b.text.localeCompare(a.text);
      case "completed-asc":
        return Number(a.completed) - Number(b.completed);
      case "completed-desc":
        return Number(b.completed) - Number(a.completed);
      default:
        return 0;
    }
  });

  return (
    <>
      <header>
        <h1>To Do</h1>
      </header>

      <main>
        <NewTodo addTodo={addTodo} />

        <div className="controls">
            <label htmlFor="sort">Sort by: </label>
            <select 
              id="sort" 
              value={sortMethod} 
              onChange={(e) => setSortMethod(e.target.value)}
            >
                <option value="date-desc">Date (Newest)</option>
                <option value="date-asc">Date (Oldest)</option>
                <option value="az-asc">A-Z</option>
                <option value="az-desc">Z-A</option>
                <option value="completed-asc">Not Completed First</option>
                <option value="completed-desc">Completed First</option>
            </select>
        </div>

        <section id="todo-list">
          {sortedTodos.map((todo) => (
             <Todo 
                key={todo.id} 
                todo={todo} 
                deleteTodo={deleteTodo}
                toggleComplete={toggleComplete}
             />
          ))}
        </section>
      </main>
      
      <footer></footer>
    </>
  )
}

export default App