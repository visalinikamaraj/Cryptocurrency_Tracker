import React, { useContext, useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import arrow_icon from "../../assets/arrow_icon.png";
import { CoinContext } from "../../context/CoinContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { setCurrency } = useContext(CoinContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const currencyHandler = (event) => {
    const value = event.target.value;
    const symbols = { usd: "$", eur: "€", inr: "₹" };
    setCurrency({ name: value, symbol: symbols[value] || "$" });
  };

  return (
    <div className="navbar">
      <div className="nav-left">
        <Link to={'/'}>
          <img src={logo} className="logo" alt="CryptoMonitor" />
        </Link>
      </div>

      <div className="nav-center">
        <select onChange={currencyHandler}>
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
          <option value="inr">INR</option>
        </select>
        <button>
          Sign up <img src={arrow_icon} alt="arrow" />
        </button>
        <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
      </div>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
         <Link to={'/'}><li>Home</li></Link>
        <li>Features</li>
        <li>Pricing</li>
        <li>Blog</li>
      </ul>
    </div>
  );
};

export default Navbar;
