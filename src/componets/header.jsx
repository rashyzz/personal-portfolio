import './header.css'

function Header(){
    return(
        <>
            <header>
                <div className="left">
                    <h1 className="logo">PROFILE</h1>
                </div>
                <ul className='nav-link'>
                    <li>
                        <a href="/">Home</a>        
                    </li>
                    <li>
                        <a href="#about">About</a>
                    </li>
                    <li>
                        <a href="#footer">Contact</a>
                    </li>
                    <li>
                        <a href="#skill">Skills</a>
                    </li>
                    <a href="/Muhammad_Rashid_Resume ATS-friendly DOCX conversion request-2.pdf" download>
                        <button>Download Resume</button>
                    </a>
                </ul>
            </header>
        </>
    )
}

export default Header