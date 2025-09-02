//  import { useState } from "react";

//  const Handle = () => {
//   const [formData, setFormData] = useState({ confirmPassword: "" });

//   const handleChange = (e) => {
//     console.log("Typed value:", e.target.value); // Jo user type kar raha hai

//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };
//   return (
//     <div>
//       <h1>Handle change</h1>
//       <input
//         type="password"
//         onChange={handleChange}
//         value={formData.confirmPassword}
//         placeholder="Enter confirm Password"
//         name="confirmPassword"
//       />
//       <p>Type Password:{formData.confirmPassword}</p>
//     </div>
//   );
// };
// export default Handle;

import React, { useState } from "react";

const Handle = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errorMessage, setErrorMessage] = useState({});
  // ✅ Validation function
  const validation = () => {
    let showError = {};
    if (!formData.username) {
      showError.username = "pls filled the inputs filed";
    }
    if (!formData.email) {
      showError.email = "pls filled the inputs filed";
    }
    if (!formData.email) {
      showError.email = "pls filled the inputs filed";
    }
    return showError; // errors return करना ज़रूरी है
  };

  const submitForm = (e) => {
     e.preventDefault();
     
    const errors = validation();
    if (Object.keys(errors).length > 0) {
      setErrorMessage(errors);
    } else {
      setErrorMessage({});
      console.log("submitted data successfully", formData);
      alert("Form submitted successfully!");
    }
  };
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value, //dynamic
    });
  };

  return (
    <div>
      <form onSubmit={submitForm}>
        <div>
          <label>userName</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
          />
          <p>My userName:{formData.username}</p>
           {errorMessage.username && <p style={{ color: "red" }}>{errorMessage.username}</p>}
        </div>
        <div>
          <label>email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          <p>My email:{formData.email}</p>
        </div>

        <div>
          <label>password</label>
          <input
            type="password"
            value={formData.password}
            name="password"
            onChange={handleChange}
          />
          <p>My Password:{formData.password}</p>
        </div>
        <div>
          <label>confirmPassword</label>
          <input
            type="password"
            value={formData.confirmPassword}
            name="confirmPassword"
            onChange={handleChange}
          />
          <p>My confirm Password:{formData.confirmPassword}</p>
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Handle;
