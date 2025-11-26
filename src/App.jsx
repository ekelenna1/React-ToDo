import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import Todo from './Todo';
import NewTodo from './NewTodo';

function App() {
  const [todos, setTodos] = useState([]);
  
  const API_URL = "https://cse2004.us/todos"; 
  const API_KEY = "6a53a8-65fee9-2b1f32-2fb65b-f3dc8b";

  useEffect(() => {
    const config = {
      headers: {
        "x-api-key": API_KEY
      }
    };

    axios.get(API_URL, config)
      .then(response => {
        setTodos(response.data);
      })
      .catch(error => console.error("Error fetching data:", error));
  }, []); 

  return (
    <>
      <header>
        <h1>To Do</h1>
      </header>

      <main>
        <NewTodo />

        <section id="todo-list">
          {todos.map((todo) => (
             <Todo key={todo.id} todo={todo} />
          ))}
        </section>
      </main>
      
      <footer>
        {/* stuff */}
      </footer>
    </>
  )
}

export default App