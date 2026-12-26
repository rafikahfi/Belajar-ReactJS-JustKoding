import { useEffect, useState } from "react";
import TitleHeader from "../components/TitleHeader";

export default function TodoView() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const inputTitle = (e) => {
    setTitle(e.target.value);
  };

  const inputBody = (e) => {
    setBody(e.target.value);
  };

  const changeStatus = (id) => {
    setTodoList((itemTodo) => itemTodo.map((data) => (data.id === id ? { ...data, isComplete: true } : data)));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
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

  useEffect(() => {
    console.log("Todo Updated:", todoList);
  }, [todoList]);
  return (
    <>
      <TitleHeader title="Todo" />
      <div className="grid gap-6 mb-6 grid-cols-2">
        {/* Tambah Form Todo */}
        <div className="border border-gray-300 p-3 rounded-2xl">
          <h2 className="text-2xl text-center font-semibold my-3">Tambah Todo</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="title" className="block mb-2 font-medium">
                Title
              </label>
              <input
                id="title"
                type="text"
                className="w-full block p-2 bg-gray-50 border border-gray-300 rounded-lg"
                onChange={inputTitle}
                value={title}
              />
            </div>
            <div className="mb-6">
              <label htmlFor="body" className="block mb-2 font-medium">
                Body
              </label>
              <input
                id="body"
                type="text"
                className="w-full block p-2 bg-gray-50 border border-gray-300 rounded-lg"
                onChange={inputBody}
                value={body}
              />
            </div>
            <div className="mb-6">
              <button
                id="body"
                type="submit"
                className="w-full block p-2 bg-orange-200 border border-gray-300 rounded-lg cursor-pointer hover:bg-orange-600 hover:text-white"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
        {/* Table Todo */}
        <div className="border border-gray-300 p-3 rounded-2xl">
          <h2 className="text-2xl text-center font-semibold my-3">Table Todo</h2>
          <table className="w-full text-sm text-left">
            <thead className="bg-orange-200 uppercase text-center">
              <tr>
                <th scope="col" className="px-6 py-3">
                  No
                </th>
                <th scope="col" className="px-6 py-3">
                  Title
                </th>
                <th scope="col" className="px-6 py-3">
                  Body
                </th>
                <th scope="col" className="px-6 py-3">
                  Status
                </th>
                <th scope="col" className="px-6 py-3">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-orange-50 text-center">
              {todoList.map((todo) => (
                <tr key={todo.id}>
                  <td className="px-6 py-3">{todo.id}</td>
                  <td className="px-6 py-3">{todo.title}</td>
                  <td className="px-6 py-3">{todo.body}</td>
                  <td className="px-6 py-3">{todo.isComplete ? "✅" : "❌"}</td>
                  <td>
                    {todo.isComplete ? (
                      <span>✅</span>
                    ) : (
                      <button
                        onClick={() => changeStatus(todo.id)}
                        className="font-bold border rounded-lg p-3 bg-green-200 hover:bg-green-600 cursor-pointer"
                      >
                        Success
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
