import "./header.css";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">

      <div className="logo">
        Rashid<span>.</span>
      </div>

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <nav className={menuOpen ? "navbar active" : "navbar"}>

        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>

        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>

        <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>

        <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>

        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

        <a
          href="/Muhammad_Rashid_Resume.pdf"
          download
          className="resume-btn"
          onClick={() => setMenuOpen(false)}
        >
          Download CV
        </a>

      </nav>

    </header>
  );
}

export default Header;