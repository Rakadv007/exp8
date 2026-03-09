import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { theme } = useContext(ThemeContext);
  const { isLoggedIn } = useContext(AuthContext);

  console.log("Navbar Re-rendered");

  return (
    <nav className={`navbar ${theme}`}>
      <div className="navbar-content">
        <h2 className={`navbar-title ${theme}`}>My App</h2>
        <div>
          <span className={isLoggedIn ? "status-badge status-logged-in" : "status-badge status-logged-out"}>
            {isLoggedIn ? "Logged In" : "Logged Out"}
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;