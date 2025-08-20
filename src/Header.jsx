import React, { useState } from "react";
import logo from "./assets/logo.png";
import "./Header.css";
import SeaFish from "./SeaFish";
import Crabs from "./Crabs";
import Prawns from "./Prawns";
import Fillets_Slices from "./Fillets_Slices";
import Combos from "./Combos";
import Todays_Deals from "./Todays_Deals";

export default function Header({ onSignInClick, user, onProfileClick }) {
  const [query, setQuery] = useState("");

  const products = [
    "Fresh Salmon",
    "Tuna Fish",
    "Crab",
    "Lobster",
    "Shrimp",
    "Catfish",
    "Pomfret",
    "King Fish",
    "Rohu",
    "Tilapia",
  ];

  const filteredProducts = products.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="header-container">
      <header className="main-header" style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:'32px'}}>
        <div className="header-left" style={{display:'flex',alignItems:'center',gap:'10px'}}>
          <img src={logo} alt="NP Fish Company Logo" className="logo-img" />
          <div className="brand-title">NP Fish Company</div>
        </div>

        <div style={{flex:1,display:'flex',justifyContent:'center'}}>
          <div className="search-bar" style={{minWidth:'350px',maxWidth:'500px',width:'100%'}}>
            <input
              className="search-input"
              type="text"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="search-btn">🔍</button>
          </div>
        </div>

        <nav className="header-nav" style={{display:'flex',alignItems:'center',gap:'24px'}}>
          <a href="#" className="header-link">Home</a>
          <a href="#" className="header-link">Shop</a>
          <a href="#" className="header-link">Offers</a>
          <a href="#" className="header-link">Contact</a>
          {user ? (
            <span className="header-link" style={{fontWeight:'bold',color:'#fff',cursor:'pointer'}} onClick={onProfileClick}>Welcome, {user}! (Profile)</span>
          ) : (
            <a href="#" className="header-link" onClick={onSignInClick}>Sign In</a>
          )}
        </nav>
      </header>

      {/* Filtered Results */}
      {query && (
        <div className="search-results">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item, index) => (
              <p key={index}>{item}</p>
            ))
          ) : (
            <p>No products found</p>
          )}
        </div>
      )}
    </div>
  );
}
