import "./skill.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaBootstrap,
  FaPython,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiDjango,
  SiMysql,
  SiJavascript,
} from "react-icons/si";

function Skills() {
  return (
    <section className="skills" id="skills">

      <h2>My Skills</h2>
      <p className="subtitle">
        Technologies I use to build modern web applications
      </p>

      <div className="skills-container">

        <div className="skill-card">
          <FaHtml5 className="icon" />
          <h3>HTML5</h3>
        </div>

        <div className="skill-card">
          <FaCss3Alt className="icon" />
          <h3>CSS3</h3>
        </div>

        <div className="skill-card">
          <SiJavascript className="icon" />
          <h3>JavaScript</h3>
        </div>

        <div className="skill-card">
          <FaBootstrap className="icon" />
          <h3>Bootstrap</h3>
        </div>

        <div className="skill-card">
          <FaReact className="icon" />
          <h3>React</h3>
        </div>

        <div className="skill-card">
          <FaPython className="icon" />
          <h3>Python</h3>
        </div>

        <div className="skill-card">
          <SiDjango className="icon" />
          <h3>Django</h3>
        </div>

        <div className="skill-card">
          <SiMysql className="icon" />
          <h3>MySQL</h3>
        </div>

        <div className="skill-card">
          <FaGitAlt className="icon" />
          <h3>Git</h3>
        </div>

      </div>

    </section>
  );
}

export default Skills;