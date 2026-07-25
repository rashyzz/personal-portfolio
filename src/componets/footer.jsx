import "./footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer" id="footer">

      <div className="footer-content">

        <h2>Muhammad Rashid</h2>

        <p>
          Python Full Stack Developer | React Developer | Django Developer
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </div>

        <div className="footer-icons">

          <a
            href="https://github.com/rashyzz"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/muhammad-rashid-42608329a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>

          <a href="mailto:rashid730617@gmail.com">
            <FaEnvelope />
          </a>

        </div>

        <a href="#home" className="top-btn">
          <FaArrowUp />
        </a>

        <hr />

        <p className="copyright">
          © 2026 Muhammad Rashid. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;