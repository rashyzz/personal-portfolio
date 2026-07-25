import "./project.css";

import slotx from "../assets/slotx.png";
import portfolio from "../assets/portfolio.png";

function Projects() {
  return (
    <section className="projects" id="projects">

      <h2>My Projects</h2>
      <p className="subtitle">
        Some of the projects I have built.
      </p>

      <div className="project-container">

        <div className="project-card">

          <img src={slotx} alt="SlotX" />

          <div className="project-content">

            <h3>SLOTX</h3>

            <p>
              Online Turf & Pool Booking Management System built using
              React, Django and MySQL.
            </p>

            <div className="tech">
              <span>React</span>
              <span>Django</span>
              <span>MySQL</span>
            </div>

            <div className="buttons">
              <a href="#">Live Demo</a>
              <a href="#">GitHub</a>
            </div>

          </div>

        </div>



        <div className="project-card">

          <img src={portfolio} alt="Portfolio" />

          <div className="project-content">

            <h3>Portfolio Website</h3>

            <p>
              Personal portfolio built with React featuring responsive
              design and modern UI.
            </p>

            <div className="tech">
              <span>React</span>
              <span>CSS</span>
              <span>Bootstrap</span>
            </div>

            <div className="buttons">
              <a href="https://personal-portfolio-ten-iota-68.vercel.app/">Live Demo</a>
              <a href="https://github.com/rashyzz">GitHub</a>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Projects;