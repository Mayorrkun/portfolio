// imports
import {Link, useLocation} from 'react-router-dom'
import {useEffect} from "react";
//
import "./css/navbar.css"
// nav bar structure



export default function NavBar() {
    const pathnames = {
        "/": "Home",
        "/About": "About",
        "/Services": "Services",
        "/Contact": "Contact"
    };
    const location = useLocation();
    let path = location.pathname;
    console.log(path);

    useEffect(()=>{
        document.querySelectorAll(".active-nav").forEach(el => {el.classList.remove("active-nav");});
        if (pathnames[path]){
            const link = document.getElementById(pathnames[path]);
            if(link){
                link.classList.add("active-nav");
            }
        }
    } ,[path])


    return <nav className="nav-bar">

        <ul>
            <li><Link to="/" id="Home">Home</Link></li>
            <li> <Link to="/About" id="About">About Me</Link></li>
            <li><Link to="/Service" id="Services">Services</Link></li>
            <li><Link to="/Contact" id="Contact">Contact Me</Link></li>
        </ul>
    </nav>
}