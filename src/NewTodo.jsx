import { useState } from 'react';
import './NewTodo.css'

function NewTodo({ addTodo }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;

    addTodo(text); 
    setText("");   
  }

  return (
    <section id="new-todo">
      <h2>Create</h2>
      <form id="new-todo-form" onSubmit={handleSubmit}>
        <input 
          id="new-todo-text" 
          type="text" 
          placeholder="needs to be done?" 
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)} 
        />
        <button id="new-todo-submit" type="submit">Create</button>
      </form>
    </section>
  );
}

export default NewTodo