# React Basic

**React Basic** is a web application built with React, Vite, React Router, and Tailwind CSS that demonstrates multi-page routing, shared state management with Context API, and a Todo management workflow.

This project was developed as part of my learning journey in React and modern frontend web development.

## Tech Stack

- **React (`^19.3.1`)** — Building interactive component-based user interfaces.
- **Vite (`^8.4.5`)** — Fast development server and production bundler with `@vitejs/plugin-react`.
- **React Router (`react-router-dom` `^7.18.8`)** — Client-side routing, layout wrappers, and nested routes.
- **Tailwind CSS (`^4.3.5`) & `@tailwindcss/vite`** — Utility-first styling integrated via the Vite plugin.
- **ESLint (`^10.17.0`)** — Code quality and React hooks/refresh linting.

## Features

### 1. Home Page

- Display a page title header and a live list of todos from shared context.
- Show each todo's title and completion status (`Selesai` or `Belum`).

### 2. Todo Page

- **Add Todo Form**: Controlled inputs for `Title` and `Body` with form submission to add new todo items and clear input fields after submission.
- **Todo Table**: Display todo items in a two-column grid layout alongside the form, showing `No`, `Title`, `Body`, `Status`, and `Action`.
- **Mark as Completed**: Mark incomplete todo items as completed via the `Success` action button.

### 3. About & Contact Pages

- Route views with page headers ready for additional page content.

### 4. Shared Layout & Global State

- Render a persistent `Navigation` bar and `Footer` around nested routes via `<Outlet />`.
- Manage global todo state and actions (`todoList`, `addTodo`, `changeStatusTodo`) through `TodoContext` and `TodoProvider`.

## Navigation Structure

The application configures routes using `createBrowserRouter` and `createRoutesFromElements` in `src/main.jsx`:

- **Home (`/`)** — Main layout (`App`) with index route `HomeView` displaying todo status.
- **About (`/about`)** — `AboutView` route page.
- **Contact (`/contact`)** — `ContactView` route page.
- **Todo (`/todo`)** — `TodoView` route page for adding and completing todos.

## Project Structure

```text
react-basic/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Navigation.jsx
│   │   └── TitleHeader.jsx
│   ├── context/
│   │   └── TodoContext.jsx
│   ├── pages/
│   │   ├── AboutView.jsx
│   │   ├── ContactView.jsx
│   │   ├── HomeView.jsx
│   │   └── TodoView.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## UI Components & Context

The application uses reusable components and context to structure shared UI and state:

| Module                         | Responsibility                                                               |
| ------------------------------ | ---------------------------------------------------------------------------- |
| `Navigation`                   | Renders the top navigation bar with the brand label and route links          |
| `Footer`                       | Renders the bottom footer bar                                                |
| `TitleHeader`                  | Renders styled page headings across views                                    |
| `TodoContext` / `TodoProvider` | Holds `todoList` state and provides `addTodo` and `changeStatusTodo` actions |

## Development Environment

- Node.js & npm
- Visual Studio Code
- Vite (`npm run dev`, `npm run build`, `npm run lint`, `npm run preview`)

## Learning Objectives

This project explores several fundamental concepts of React web development:

- Structuring React projects with Vite and Tailwind CSS v4.
- Building reusable UI components and passing props.
- Managing multi-page navigation and nested layouts with React Router.
- Using `useState`, `useEffect`, `createContext`, and `useContext` for state and side effects.
- Handling controlled form inputs and updating array state immutably.

## Acknowledgements

- **JustKoding** — React learning resources and tutorials.
- **React & React Router Documentation** — Official guides and references.

---

Developed as a personal learning project to explore React and frontend web development fundamentals.
