


# React ToDo Manager with REST API Integration

### Overview
This project is a React based task management app. It demonstrates full CRUD capabilities by interacting with a remote REST API and implements complex client-side state logic for dynamic sorting and filtering.

### Key Features
* **Full CRUD Operations:** Implements Create, Read, Update, and Delete functionality using **Axios** to communicate with a backend endpoint (`/todos`).
* **Dynamic Sorting Engine:** Features a custom sorting algorithm allowing users to organize tasks by:
    * **Date:** Created (Newest vs. Oldest)
    * **Alphabetical:** Text content (A-Z vs. Z-A)
    * **Status:** Completion (Pending vs. Done)
* **Optimistic UI Updates:** State is managed locally to provide instant feedback while asynchronous API calls complete in the background.
* **Security Best Practices:** API keys are managed via environment variables (`import.meta.env`) to prevent exposure in the codebase.
* **Modern React Patterns:** Utilizes Functional Components, Hooks (`useState`, `useEffect`), and controlled inputs.

### Tech Used
* **Frontend:** React.js (Vite)
* **HTTP Client:** Axios
* **Styling:** CSS3 (Variables & Flexbox)
* **Version Control:** Git

### Sorting Logic
The application manages view state without mutating the original data by using shallow copies and locale comparison for accurate string sorting.

```javascript
// Dynamic sorting logic located in App.jsx
const sortedTodos = todos.slice().sort((a, b) => {
  switch (sortMethod) {
    case "az-asc":
      return a.text.localeCompare(b.text);
    case "date-desc":
      return b.created - a.created;
    case "completed-asc":
      return Number(a.completed) - Number(b.completed);
    default:
      return 0;
  }
});




How to Run
Clone the repository.

Install dependencies:

    npm install

Create a .env file in the root directory and add your API Key:

    VITE_API_KEY=your_key_here //(use 6a53a8-65fee9-2b1f32-2fb65b-f3dc8b)

Start the development server:
    npm run dev





Note: Historic commits may contain a deprecated API key for a school server. This key is no longer active and has been removed from the production build.