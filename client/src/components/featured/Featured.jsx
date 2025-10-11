// yug-baid/divflow/DivFlow-44ea28378160d5bfe6834bf033089b032722f709/client/src/components/featured/Featured.jsx
import React, { useState } from "react";
import "./Featured.scss";
import { useNavigate } from "react-router-dom";

const Featured = () => {
  const [input, setInput] = useState("");
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/gigs?search=${input}`);
  };
  return (
    <div className="featured">
      <div className="container">
        <div className="left">
          <h1>
            Find top-tier <span className="highlight">freelance</span> talent for your business.
          </h1>
          <div className="search">
            <div className="search-input">
              <img src="./img/search.png" alt="" />
              <input
                type="text"
                placeholder="What service are you looking for today?"
                onChange={(e) => setInput(e.target.value)}
              />
            </div>
            <button onClick={handleClick}>Search</button>
          </div>
          <div className="popular">
            <span>Popular:</span>
            <button>Web Design</button>
            <button>Wordpress</button>
            <button>Logo Design</button>
            <button>AI Services</button>
          </div>
        </div>
        <div className="right">
          <img src="./img/freelancer.png" alt="A smiling freelancer" />
        </div>
      </div>
    </div>
  );
};

export default Featured;