import { useEffect, useState } from "react";

function Header() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.style.backgroundColor = "black";
      document.body.style.color = "white";
      localStorage.setItem("darkMode", "true");
    } else {
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
      localStorage.setItem("darkMode", "false");
    }
  }, [darkMode]);

  return (
    <div>
      <h1>Task Tracker</h1>
      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Dark Mode
      </button>
    </div>
  );
}

export default Header;
