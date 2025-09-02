import React from "react";
import { Link } from "react-router-dom";


const Navbar = () => {
  return (
    <div>
      <nav>
        <ul>
            <li><Link to="sign-up">Sign-up</Link></li>
            <li><Link to="form">Form</Link></li>
            <li><Link to="handle">Handle</Link></li>
            <li><Link to="home">Home</Link></li>
            <li><Link to="learning">Learning</Link></li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
