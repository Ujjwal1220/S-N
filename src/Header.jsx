import React from "react";

const Header = () => {
  return (
    <div id="header">
      <img className="logo" src="logo.png" alt="Logo" />
      <span className="about">
        <h4>Home</h4>
        <h4>About</h4>
        <h4>Contact Us</h4>
        <h4>Cart</h4>
      </span>
    </div>
  );
};

export default Header;
