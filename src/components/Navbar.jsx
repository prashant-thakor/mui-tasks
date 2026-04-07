import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [active, setActive] = useState("Home");

  return (
    <nav className="navbar">
      <ul>
        {["Home", "About", "Contact"].map((item) => (
          <li
            key={item}
            className={active === item ? "active" : ""}
            onClick={() => setActive(item)}
          >
            {item}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;