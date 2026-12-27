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
    let todoArray = todoList.length;
    setTodoList([
      ...todoList,
      {
        id: todoArray + 1,
        title,
        body,
        isComplete: false,
      },
    ]);
    setTitle("");
    setBody("");
  };

  const changeStatusTodo = (id) => {
    setTodoList((itemTodo) => itemTodo.map((data) => (data.id === id ? { ...data, isComplete: true } : data)));
  };

  return <TodoContext.Provider value={{ todoList, addTodo, changeStatusTodo }}>{children}</TodoContext.Provider>;
};
