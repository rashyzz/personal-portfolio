import './section1.css'
import me2 from '../assets/me2.png'

function Section1(){
    return(
        <>
        <section className="home">
            <div className="content">
                 <h1>I am<br/> MUHAMMAD <br /> RASHID</h1>
                 <p>Python Full Stack Developer<br/>
                    React Learner | Django Backend Developer</p>
                  <div className="btn">
                    <a href="/Muhammad_Rashid_Resume ATS-friendly DOCX conversion request-2.pdf" target="_blank" rel="noopener noreferrer">
                     <button>View Resume</button>
                    </a>
                    <a href="#footer">
                        <button>Contact me</button>
                    </a>
                    
                  </div>
                  
            </div>
           
            <img src={me2} alt="me" />
        </section>
            
        </>
    )
}

export default Section1