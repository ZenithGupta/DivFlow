import React from "react";
import "./Features.scss";

const Features = () => {
  return (
    <>
      <div className="features">
        <div className="container">
          <div className="item">
            <h1 style={{color:"#B9FF66"}}>A Whole World of Freelance Talent at your fingertips</h1>
            <div className="title">
              <img src="./img/check.png" alt="check icon" />
              The best for every budget
            </div>
            <p>
              Find high-quality services at every price point. No hourly rates,
              just project-based pricing.
            </p>
            <div className="title">
              <img src="./img/check.png" alt="check icon" />
              Quality work done quickly
            </div>
            <p>
              Find the right freelancer to begin working on your project within
              minutes.
            </p>
            <div className="title">
              <img src="./img/check.png" alt="check icon" />
              Protected payments, every time
            </div>
            <p>
              Always know what you'll pay upfront. Your payment isn't released
              until you approve the work.
            </p>
            <div className="title">
              <img src="./img/check.png" alt="check icon" />
              24/7 support
            </div>
            <p>
              Questions? Our round-the-clock support team is available to help
              anytime, anywhere.
            </p>
          </div>
          <div className="item">
            <video
              src="https://fiverr-res.cloudinary.com/video/upload/t_fiverr_hd/vmvv3czyk2ifedefkau7"
              controls
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
      <div className="features bg-limoncello">
        <div className="container">
          <div className="item">
            <h2>DivFlow Business.</h2>
            <h1>
              A solution built for <span className="italic">business</span>
            </h1>
            <p>
              Upgrade to a curated experience to access vetted talent and
              exclusive tools
            </p>
            <div className="title" style={{color:"black"}}>
              <img src="./img/check.png" alt="check icon" />
              Talent matching
            </div>
            <div className="title"  style={{color:"black"}}>
              <img src="./img/check.png" alt="check icon" />
              Dedicated account management
            </div>
            <div className="title"  style={{color:"black"}}>
              <img src="./img/check.png" alt="check icon" />
              Team collaboration tools
            </div>
            <div className="button-container">
              <button>Explore DivFlow Business</button>
            </div>
          </div>
          <div className="item">
            <img src="./img/business.webp" alt="Business Solutions" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Features;