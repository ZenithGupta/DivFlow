import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.scss";
import request from "../../utils/request.utils";

const Navbar = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = () => {
    window.scrollY > 0 ? setActive(true) : setActive(false);
  };

  useEffect(() => {
    window.addEventListener("scroll", isActive);
    return () => {
      window.removeEventListener("scroll", isActive);
    };
  }, []);

  const handleLogout = async () => {
    await request.post("/auth/logout");
    localStorage.removeItem("currentUser");
    navigate("/");
  };
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div className={active || pathname !== "/" ? "navbar active" : "navbar"}>
      <div className="container">
        <div className="logo">
          <Link className="link" to="/">
            <img className="logo-img" src="./img/logo2.png" alt="" />
          </Link>
        </div>
        <div className="links">
          <Link className="link" to="/gigs">Explore</Link>
          
          {/* --- Freelancer Links --- */}
          {currentUser?.isSeller && (
            <>
              <Link className="link" to="/jobs">Browse Jobs</Link>
              <Link className="link" to="/requests">Browse Requests</Link>
              <Link className="link" to="/mygigs">My Gigs</Link>
            </>
          )}

          {/* --- Client Links --- */}
          {currentUser && !currentUser.isSeller && (
            <>
             <Link className="link" to="/post-job">Post a Job</Link>
              <Link className="link" to="/my-projects"> My Projects</Link>
              </>
          )}

          {!currentUser && (
            <Link className="link" to="/login">
              Sign in
            </Link>
          )}

          {currentUser ? (
            <div className="user" onClick={() => setOpen(!open)}>
              <img src={currentUser?.img || "/img/noavatar.png"} alt="" />
              <span>{currentUser?.username}</span>
              {open && (
                <div className="options">
                  {!currentUser.isSeller && (
                     <Link className="link" to="/my-jobs">My Jobs</Link>
                  )}  
                  <Link className="link" to="/orders">
                    Orders
                  </Link>
                  <Link className="link" onClick={handleLogout}>
                    Logout
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <Link className="link" to="/register">
              <button>Join</button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;