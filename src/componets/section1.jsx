import './section1.css'
import me2 from '../assets/me2.png'
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";


function Section1(){
    return(
        <>
        <section className="home">
            <video
  className="bg-video"
  src="/bg-vdo.mp4"
  autoPlay
  muted
  loop
  playsInline
/>
            <div className="content">
                 <h1>Hi,I'm<br/> MUHAMMAD RASHID</h1>
                <TypeAnimation
  sequence={[
    "Python Full Stack Developer",
    2000,
    "React Developer",
    2000,
    "Django Backend Developer",
    2000,
    "Frontend Developer",
    2000,
  ]}
  wrapper="span"
  speed={50}
  repeat={Infinity}
  className="typing"
/>
                  <div className="btn">
                    <a href="/Muhammad_Rashid_Resume ATS-friendly DOCX conversion request-2.pdf" target="_blank" rel="noopener noreferrer">
                     <button>View Resume</button>
                    </a>
                    <a href="#footer">
                        <button>Contact me</button>
                    </a>
                    
                  </div>
                  <div className="social-icons">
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

                        <a href="rashid730617@gmail.com">
                            <FaEnvelope />
                        </a>
                    </div>
                  
            </div>
           
            <img
                src={me2}
                alt="me"
                data-aos="zoom-in"
                data-aos-duration="1200"    
            />
        </section>
            
        </>
    )
}

export default Section1