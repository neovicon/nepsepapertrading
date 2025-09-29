import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

function TopBar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="top-bar">
      <button onClick={toggleTheme}>
        Toggle Theme (Current: {theme})
      </button>
    </div>
  );
}

export default TopBar;