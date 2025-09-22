import React, { useState } from "react";
import './SignupPage.css'
import { Link } from "react-router-dom";

const SignupPage = () => {
  const [signupData, setUserSignupData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    dept: "",
  });
  const [visiblePassword, setVisiblePassword] = useState({});
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  //toggle Password
  const togglePassword = (id) => {
    setVisiblePassword((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Onchange function
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserSignupData({ ...signupData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    if (signupData.password !== signupData.confirmPassword) {
      setError("Password does not match");
      return;
    }
    const payload = {
      username: signupData.username,
      email: signupData.email,
      password: signupData.password,
      dept:signupData.dept
    };
    try {
      const response = await fetch("http://127.0.0.1:2001/signupregister", {
        method: "POST",
        headers: { "content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (response.ok) {
        setMessage(data.message || "Registered successfully");
      } else {
        setError(data.error || "Registration Failed");
      }
    } catch (err) {
      setError("Failed to connect to the server");
    }
  };
  return (
    <div className="signup-BOX ">
      <form className="signupcard" onSubmit={handleSubmit}>
        <h1>Register</h1>
        <input
          className="user-box"
          type="text"
          placeholder="Enter Your name"
          value={signupData.username}
          name="username"
          onChange={handleChange}
          required
        />

        <input
          className="user-box"
          type="email"
          placeholder="Enter your Email"
          value={signupData.email}
          name="email"
          onChange={handleChange}
          required
        />
        <input
          className="user-box"
          type={visiblePassword[signupData._id] ? "text" : "password"}
          placeholder="Password"
          value={signupData.password}
          name="password"
          onChange={handleChange}
        />

        <button
          className="pswd-show"
          onClick={() => togglePassword(signupData._id)}
        >
          {visiblePassword[signupData._id] ? "Hide" : "Show"}
        </button>
        <input
          className="user-box"
          type="password"
          placeholder="Confirm Password"
          value={signupData.confirmPassword}
          name="confirmPassword"
          onChange={handleChange}
          required
        />

        <input
          className="user-box"
          type="text"
          placeholder="Department"
          value={signupData.dept}
          name="dept"
          onChange={handleChange}
          required
        />
        <button type="submit" className="sign-in">
          Register
        </button>
        <p className="login-p">
          Already have an account? <Link to="/">Login</Link>
        </p>
        {error && (
          <p
            style={{
              color: "red",
              fontSize: "18px",
            }}
          >
            {error}
          </p>
        )}
        {message && (
          <p
            style={{
              color: "green",
              fontSize: "18px",
            }}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default SignupPage;
