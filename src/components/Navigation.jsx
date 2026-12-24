export default function Navigation() {
  return (
    <nav className="flex justify-between bg-orange-200">
      <h1 className="text-2xl font-bold text-orange-500 flex items-center p-5">Logo</h1>
      <ul className="flex flex-row gap-8 p-5">
        <li className="hover:text-orange-500">
          <a href="#">Home</a>
        </li>
        <li className="hover:text-orange-500">
          <a href="#">About</a>
        </li>
        <li className="hover:text-orange-500">
          <a href="#">Todo</a>
        </li>
      </ul>
    </nav>
  );
}
