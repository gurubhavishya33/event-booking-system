import React from "react";
import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="auth-page">

      <div className="auth-card">

        <h1>Register</h1>

        <p className="auth-text">
          Create your EventHub account
        </p>

        <form>

          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your name"
          />

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Create password"
          />

          <label>Confirm Password</label>

          <input
            type="password"
            placeholder="Confirm password"
          />

          <button type="submit">
            Register
          </button>

        </form>

        <p className="switch-text">
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;