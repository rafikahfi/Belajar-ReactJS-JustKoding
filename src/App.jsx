import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navigation />
      <main className="h-screen">
        <h1 class="text-3xl font-bold underline">Hello world!</h1>
      </main>
      <Footer />
    </>
  );
}

export default App;
