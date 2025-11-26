import './NewTodo.css'

function NewTodo() {
  return (
  <section id="new-todo">
    <h2>Create</h2>
    <form id="new-todo-form">
      <input id="new-todo-text" type="text" placeholder="needs to be done?" autoFocus />
      <button id="new-todo-submit" type="submit">Create</button>
    </form>
  </section>
);
}

export default NewTodo