import React from "react";
import { Link } from "react-router-dom";
import "../app.css";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        EventHub
      </div>

      {/* Navigation Links */}
      <div className="nav-links">

        {/* Home */}
        <Link to="/">
          Home
        </Link>

        {/* Events */}
        <Link to="/events">
          Events
        </Link>

        {/* About */}
        <a href="/#about">
          About
        </a>

        {/* Contact */}
        <a href="/#contact">
          Contact
        </a>

        {/* Login */}
        <Link
          to="/login"
          className="login-btn"
        >
          Login
        </Link>

        {/* Register */}
        <Link
          to="/register"
          className="register-btn"
        >
          Register
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;