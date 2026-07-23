// import {Link} from "react-router-dom"
import "../css/hom.css"
import Header from "../componets/header";
import Section1 from "../componets/section1";
import About from "./about"
import Skill from "../componets/skill"
import Project from "../componets/project";
import Footer from "../componets/footer";

function Home(){
    return (
        <>
            <Header />
            <Section1 />     
            
            <Skill/>
            <Project />
            <About />
            <Footer />
        </>
    )
}

export default Home;