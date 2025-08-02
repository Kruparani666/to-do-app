Tasker – To-Do App (Frontend Only)

A clean, responsive, and functional To-Do app built using **React**, **Vite**, and **plain CSS**. Includes mock login, sidebar navigation, task filtering, editing, and localStorage persistence — all without a backend.

---

Tech Stack

- ⚛️ React (with Hooks + Context API)
- ⚡ Vite (for fast dev/build)
- 🧭 React Router DOM
- 💾 localStorage (for task persistence)
- 🎨 Plain CSS

Folder Structure
src/
├── App.jsx
├── App.css
├── main.jsx
├── context/
│ └── TaskContext.jsx
├── pages/
│ ├── Login.jsx
│ ├── Login.css
│ ├── Home.jsx
│ └── Home.css
├── components/
│ ├── Sidebar.jsx
│ ├── Sidebar.css
│ ├── Tasks.jsx
│ ├── Tasks.css
│ ├── TaskItem.jsx
│ └── TaskItem.css

# Install dependencies
npm install

# Start the development server
npm run dev


Usage
->Visit http://localhost:5173
->Login using any email/password (mock only)
->Add and manage tasks
->Tasks are saved automatically in your browser