import React, { useState } from "react";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  //state for error
  const [error, setError] = useState({});
  //email regex
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  //Form Validation
  const validate = () => {
    let newError = {};
    if (!formData.name) newError.name = "Name is reuired";

    // Email check with regex
    if (!formData.email.trim()) {
      newError.email = "Email is required";
    } else if (!emailRegex.test(formData.email.trim())) {
      newError.email = "Invalid email address";
    }
    console.log(
      "Email check:",
      formData.email,
      emailRegex.test(formData.email)
    );

    if (!formData.phone) newError.phone = "phone is reuired";

    if (!formData.password) {
      newError.password = "password is reuired";
    } else if (!passwordRegex.test(formData.password)) {
      newError.password =
        "Password must be at least 8 characters long, contain uppercase and lowercase letters, a number, and a special character.";
    }

    if (formData.confirmPassword !== formData.password)
      newError.confirmPassword = "Passwords do not match";

    if (!formData.confirmPassword.length > 0) {
      newError.confirmPassword = "Please required confirmPassword";
    }

    return newError;
  };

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
              type="text"
              value={formData.email}
              name="email"
              onChange={handleChange}
              placeholder="Enter Email Address"
              autoComplete="username"
            />
            {error.email && <p style={{ color: "red" }}>{error.email}</p>}
          </div>
          <div className="">
            <label>Phone Number *</label>
            <input
              type="tel"
              value={formData.phone}
              name="phone"
              onChange={handleChange}
              placeholder="Enter Phone Number"
            />
            {error.phone && <p style={{ color: "red" }}>{error.phone}</p>}
          </div>
          <div className="">
            <label>Password *</label>
            <input
              type="password"
              value={formData.password}
              name="password"
              onChange={handleChange}
              placeholder="Enter Password"
              autoComplete="new-password"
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
              autoComplete="new-password"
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

export default Form;
