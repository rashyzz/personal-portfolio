import { useState } from 'react'
import './header.css'

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header>
            <div className="left">
                <h1 className="logo">PROFILE</h1>
            </div>

            <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle navigation menu">
                <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}></span>
            </button>

            <ul className={`nav-link ${isMenuOpen ? 'active' : ''}`}>
                <li>
                    <a href="/" onClick={closeMenu}>Home</a>        
                </li>
                <li>
                    <a href="#about" onClick={closeMenu}>About</a>
                </li>
                <li>
                    <a href="#skill" onClick={closeMenu}>Skills</a>
                </li>
                <li>
                    <a href="#footer" onClick={closeMenu}>Contact</a>
                </li>
                <li className="resume-btn-item">
                    <a href="/Muhammad_Rashid_Resume ATS-friendly DOCX conversion request-2.pdf" download onClick={closeMenu}>
                        <button className="resume-btn">Download Resume</button>
                    </a>
                </li>
            </ul>
        </header>
    )
}

export default Header