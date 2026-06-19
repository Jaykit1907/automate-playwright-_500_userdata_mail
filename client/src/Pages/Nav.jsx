import { Link, NavLink, Routes, Route } from "react-router-dom";
import "./Nav.css";
import About from "./About";
import Home from "./Home";
import Contact from "./Contact";

const Nav = () => {
    return (<>
        <div className="nav">
            <div className="links">
                <NavLink to="/" >Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/contact">Contact</NavLink>
            </div>
        </div>

        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
        </Routes>

    </>);
}

export default Nav;