import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import "./College.css";

const Collage = () => {
  return (
    <div className="collage-container">
      <h1 className="collage-title">College Page</h1>
      <nav className="nav-links">
        <NavLink to="" className="link">
          Student
        </NavLink>
        <NavLink to="Department" className="link">
          Department
        </NavLink>
        <NavLink to="Details" className="link">
          College Details
        </NavLink>
      </nav>
      <br />
      <br />
      <Outlet />
    </div>
  );
};

export default Collage;
