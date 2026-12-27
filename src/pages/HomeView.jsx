import TitleHeader from "../components/TitleHeader";
import { TodoContext } from "../context/TodoContext";
import { useContext } from "react";
export default function HomeView() {
  const { todoList } = useContext(TodoContext);

  return (
    <>
      <TitleHeader title="Home" />
      <ul>
        {todoList.map((todo) => (
          <li key={todo.id}>
            {todo.title} : Status ({todo.isComplete ? "Selesai" : "Belum"})
          </li>
        ))}
      </ul>
    </>
  );
}
