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
        const newTodos = [response.data, ...todos];
        setTodos(newTodos);
      })
      .catch(error => console.error("Error adding todo:", error));
  }

  function deleteTodo(id) {
    axios.delete(`${API_URL}/${id}`)
      .then(response => {
        const newTodos = todos.filter(todo => todo.id !== id);
        setTodos(newTodos);
      })
      .catch(error => {
        if (error.response && error.response.status === 404) {
             const newTodos = todos.filter(todo => todo.id !== id);
             setTodos(newTodos);
        } else {
             console.error("Error deleting todo:", error);
        }
      });
  }

  function toggleComplete(todo) {
    const updatedTodo = { ...todo, completed: !todo.completed };

    axios.put(`${API_URL}/${todo.id}`, updatedTodo)
      .then(response => {
        const newTodos = todos.map(t => 
          t.id === todo.id ? response.data : t
        );
        setTodos(newTodos);
      })
      .catch(error => console.error("Error updating todo:", error));
  }

  return (
    <>
      <header>
        <h1>To Do</h1>
      </header>

      <main>
        <NewTodo addTodo={addTodo} />

        <section id="todo-list">
          {todos.map((todo) => (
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