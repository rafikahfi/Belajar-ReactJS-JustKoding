import { createContext, useState } from "react";

export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [todoList, setTodoList] = useState([
    {
      id: 1,
      title: "Bangun Tidur",
      body: "Salat Subuh",
      isComplete: true,
    },
    {
      id: 2,
      title: "Olahraga",
      body: "Lari dekat rumah",
      isComplete: false,
    },
    {
      id: 3,
      title: "Nyari Gawe dan Belajar",
      body: "Ngoding",
      isComplete: false,
    },
  ]);

  const addTodo = (title, body) => {
    const nextId = todoList.length > 0 ? Math.max(...todoList.map((todo) => todo.id)) + 1 : 1;

    setTodoList((prevTodos) => [
      ...prevTodos,
      {
        id: nextId,
        title: title.trim(),
        body: body.trim(),
        isComplete: false,
      },
    ]);
  };

  const changeStatusTodo = (id) => {
    setTodoList((itemTodo) => itemTodo.map((data) => (data.id === id ? { ...data, isComplete: true } : data)));
  };

  return <TodoContext.Provider value={{ todoList, addTodo, changeStatusTodo }}>{children}</TodoContext.Provider>;
};
