import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import Todo from './Todo';
import NewTodo from './NewTodo';

function App() {
  const [todos, setTodos] = useState([]);
  
  const API_URL = "https://cse2004.us/todos"; 
  const API_KEY = "6a53a8-65fee9-2b1f32-2fb65b-f3dc8b";

  const config = {
    headers: {
      "x-api-key": API_KEY
    }
  };

  useEffect(() => {
    axios.get(API_URL, config)
      .then(response => {
        setTodos(response.data);
      })
      .catch(error => console.error("Error fetching data:", error));
  }, []); 

  function addTodo(text) {
    const newTodo = { text: text };

    axios.post(API_URL, newTodo, config)
      .then(response => {
        const newTodos = [response.data, ...todos];
        setTodos(newTodos);
      })
      .catch(error => console.error("Error adding todo:", error));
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
             <Todo key={todo.id} todo={todo} />
          ))}
        </section>
      </main>
      
      <footer>
      </footer>
    </>
  )
}

export default App