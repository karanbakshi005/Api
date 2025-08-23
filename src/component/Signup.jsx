import React, { useState } from "react";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  //state for error
  const [error, setError] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  //Form Validation
  const validate = () => {
    let newError = {};
    if (!formData.name) newError.name = "Name is reuired";
    if (!formData.email) newError.email = "email is reuired";
    if (!formData.phone) newError.phone = "phone is reuired";
    if (formData.password.length <= 6)
      newError.password = "Password must be 6+ chars";
    if (!formData.password) newError.password = "password is reuired";
    if (formData.confirmPassword !== formData.password)
      newError.confirmPassword = "Passwords do not match";
    return newError;
  };
  // if(formData.confirmPassword )
  // newError.confirmPassword = "confirmPassword" === "newError.password"

  //for submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    const newError = validate();
    if (Object.keys(newError).length > 0) {
      setError(newError);
    } else {
      setError({});
      console.log("Form Data Submitted:", formData);
      alert("Account created successfully!");
    }
  };

  return (
    <div>
      <div className="">
        <h1> Welcome</h1>
        <p>Create an account to explore special features only for members</p>

        <form
          onSubmit={handleSubmit}
          style={{ maxWidth: "400px", margin: "auto" }}
        >
          <div className="">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              value={formData.name}
              name="name"
              onChange={handleChange}
            />
            {error.name && <p style={{ color: "red" }}>{error.name}</p>}
          </div>
          <div className="">
            <label>Email</label>
            <input
              type="email"
              value={formData.email}
              name="email"
              onChange={handleChange}
              placeholder="Enter Email Address"
            />
            {error.email && <p style={{ color: "red" }}>{error.email}</p>}
          </div>
          <div className="">
            <label>Phone Number *</label>
            <input
              type="number"
              value={formData.phone}
              name="phone"
              onChange={handleChange}
              placeholder="Enter Phone Number"
            />
            {error.number && <p style={{ color: "red" }}>{error.number}</p>}
          </div>
          <div className="">
            <label>Password *</label>
            <input
              type="password"
              value={formData.password}
              name="password"
              onChange={handleChange}
              placeholder="Enter Password"
            />
            {error.password && <p style={{ color: "red" }}>{error.password}</p>}
          </div>
          <div className="">
            <label>Confirm Password *</label>
            <input
              type="password"
              value={formData.confirmPassword}
              name="confirmPassword"
              onChange={handleChange}
              placeholder="Enter Confirm Password"
            />
            {error.confirmPassword && (
              <p style={{ color: "red" }}>{error.confirmPassword}</p>
            )}
          </div>
          <button type="submit">Create Account</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
