import { Link } from "react-router-dom";

export default function Navigation({ listItem }) {
  return (
    <nav className="flex justify-between bg-orange-200">
      <h1 className="text-2xl font-bold text-orange-500 flex items-center p-5">Logo</h1>
      <ul className="flex flex-row gap-8 p-5">
        {listItem.map((item) => (
          <li className="hover:text-orange-500" key={item.id}>
            <Link to={item.url}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
