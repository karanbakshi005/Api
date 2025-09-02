import React, { useState } from "react";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const handleClick = (e) => {
    console.log("Email:", email);
    console.log("Password:", password);
  };

  const handleChange = (e) => {
    const val = e.target.value;
    setEmail(val);
    if (!val) setError("Email is required");
    else if (!emailRegex.test(val)) setError("Invalid email format");
    else setError("");
  };

  return (
    <div>
      <form>
        <div className="">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={handleChange}
            placeholder="Enter your email"
            autoComplete="current-username"
            required
          />

          {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
        <div className="">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </div>
        <div className="">
          <button onClick={handleClick} type="submit">
            Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default Signup;
