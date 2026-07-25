import "./about.css";
import me2 from "../assets/me2.png";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-image">
        <img src={me2} alt="Muhammad Rashid" />
      </div>

      <div className="about-content">

        <h2>About Me</h2>

        <h3>Python Full Stack Developer</h3>

        <p>
          I'm Muhammad Rashid, a BCA graduate from Wayanad, Kerala.
          I'm passionate about building modern, responsive web applications
          using React, Python, Django, and MySQL.
        </p>

        <p>
          I enjoy learning new technologies and creating projects that solve
          real-world problems. My goal is to grow as a Full Stack Developer
          and build efficient, user-friendly web applications.
        </p>

        <div className="about-info">

          <div>
            <span>Name</span>
            <p>Muhammad Rashid</p>
          </div>

          <div>
            <span>Education</span>
            <p>BCA Graduate</p>
          </div>

          <div>
            <span>Location</span>
            <p>Wayanad, Kerala</p>
          </div>

          <div>
            <span>Email</span>
            <p>rashid730617@gmail.com</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;