import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <NavLink to="/">MySite</NavLink>
      </div>
      <ul className="navbar-NavLinks">
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/USA/IN/About">About</NavLink></li>
        <li><NavLink to="/USA/IN/Team">Team</NavLink></li>
        <li><NavLink to="/USA/IN/Contact">Contact</NavLink></li>
        <li><NavLink to="/Users">Users</NavLink></li>
        <li><NavLink to="/Collage">Collage</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navbar;
