import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  console.log("ThemeToggle Re-rendered");

  return (
    <div className={`theme-container ${theme}`}>
      <div className="theme-content">
        <p className={`theme-text ${theme}`}>Current Theme: <span>{theme}</span></p>
        <button
          onClick={toggleTheme}
          className="theme-button"
        >
          Toggle Theme
        </button>
      </div>
    </div>
  );
};

export default ThemeToggle;