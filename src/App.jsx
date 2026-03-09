import { useContext } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import ThemeToggle from "./components/ThemeToggle";
import { ThemeContext } from "./context/ThemeContext";

function App() {
  const { theme } = useContext(ThemeContext);

  console.log("App Re-rendered");

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <Navbar />
        <div className="mt-8">
          <ThemeToggle />
        </div>
        <div className="mt-8">
          <Dashboard />
        </div>
      </div>
    </div>
  );
}

export default App;