import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";

export default function App() {
  const listItem = [
    {
      id: 1,
      name: "Home",
      url: "/",
    },
    {
      id: 2,
      name: "About",
      url: "/about",
    },
    {
      id: 3,
      name: "Contact",
      url: "/contact",
    },
    {
      id: 4,
      name: "Todo",
      url: "/todo",
    },
  ];

  return (
    <>
      <Navigation listItem={listItem} />
      <main className="h-screen">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
