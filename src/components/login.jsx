import React from "react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div
      style={{
        minHeight: "100vh",
        paddingTop: "72px",

        background:
          "linear-gradient(135deg, #10001f, #280052, #080014)",

        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "420px",
          padding: "40px",

          background: "rgba(255, 255, 255, 0.08)",

          borderRadius: "18px",

          border: "1px solid rgba(255, 255, 255, 0.15)",

          boxShadow: "0 15px 40px rgba(0, 0, 0, 0.35)",

          backdropFilter: "blur(10px)",
        }}
      >

        {/* Heading */}
        <h1
          style={{
            textAlign: "center",
            color: "#ff72f3",
            fontSize: "36px",
            marginBottom: "10px",
          }}
        >
          Login
        </h1>

        {/* Description */}
        <p
          style={{
            textAlign: "center",
            color: "#d8d0e8",
            marginBottom: "30px",
            fontSize: "16px",
          }}
        >
          Login to your EventHub account
        </p>

        <form>

          {/* Email */}
          <label
            style={{
              color: "white",
              fontSize: "15px",
              fontWeight: "600",
            }}
          >
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            style={{
              width: "100%",
              padding: "13px",
              marginTop: "8px",
              marginBottom: "15px",

              boxSizing: "border-box",

              borderRadius: "8px",

              border: "1px solid rgba(255,255,255,0.25)",

              background: "rgba(255,255,255,0.1)",

              color: "white",

              outline: "none",

              fontSize: "15px",
            }}
          />

          {/* Password */}
          <label
            style={{
              color: "white",
              fontSize: "15px",
              fontWeight: "600",
            }}
          >
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            style={{
              width: "100%",
              padding: "13px",
              marginTop: "8px",

              boxSizing: "border-box",

              borderRadius: "8px",

              border: "1px solid rgba(255,255,255,0.25)",

              background: "rgba(255,255,255,0.1)",

              color: "white",

              outline: "none",

              fontSize: "15px",
            }}
          />

          {/* Login Button */}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",

              marginTop: "20px",

              background:
                "linear-gradient(90deg, #08bfff, #c04cff)",

              color: "white",

              border: "none",

              borderRadius: "8px",

              cursor: "pointer",

              fontWeight: "bold",

              fontSize: "16px",
            }}
          >
            Login
          </button>

        </form>

        {/* Register Link */}
        <p
          style={{
            textAlign: "center",
            marginTop: "25px",
            color: "#d8d0e8",
          }}
        >
          Don't have an account?{" "}

          <Link
            to="/register"
            style={{
              color: "#65d9ff",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;