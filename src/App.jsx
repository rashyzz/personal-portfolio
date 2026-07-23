// import {Routes,Route} from "react-router-dom";

import Home from "./pages/home"
// import About from "./pages/about"
// import Contact from "./pages/contact"


function App() {
  return (
    <>
      {/* <nav>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>contact</Link>
      </nav> */}
        
      {/* <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
      </Routes> */}
      <Home />
    </>
  );
}

export default App;