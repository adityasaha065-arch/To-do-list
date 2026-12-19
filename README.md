# React To Do List

A to-do list web app built with React and Vite. It was made as a college project.

## Features

- Add, edit, delete and complete tasks
- Priority levels (high, medium, low) shown as coloured badges
- Categories, plus the ability to add your own
- Due dates, with overdue tasks highlighted
- Filter by status (all, active, completed) and by category
- Search tasks by text
- Sort by newest, due date, priority or A to Z
- Progress bar with total, active and completed counts
- Undo after deleting a task or clearing completed tasks
- Light and dark mode
- Tasks are saved automatically in the browser (localStorage)
- Export tasks to a JSON file and import them again

## How to run

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
react-to-do-list/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                 entry point
    ├── App.jsx                  main component and all app state
    ├── utils.js                 helpers (dates, ids, import validation)
    ├── styles.css               all styling, light and dark themes
    ├── hooks/
    │   └── useLocalStorage.js   useState that saves to localStorage
    └── components/
        ├── TodoForm.jsx         form for adding a task
        ├── TodoItem.jsx         one task, with inline editing
        ├── Toolbar.jsx          search, filter and sort controls
        └── Stats.jsx            counts and progress bar
```

## React concepts used

- Function components and props
- `useState`, `useEffect`, `useMemo` and `useRef` hooks
- A custom hook (`useLocalStorage`)
- Lifting state up (`App` owns the tasks; child components receive them as props)
- Controlled form inputs
- Conditional rendering and list rendering with keys
