import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.scss";
import upload from "../../utils/upload.utils";
import request from "../../utils/request.utils";

const Register = () => {
  const [userType, setUserType] = useState(null); // 'client' or 'freelancer'
  const [file, setFile] = useState(null);
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    img: "",
    country: "",
    isSeller: false,
    desc: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser((prev) => {
      return { ...prev, [e.target.name]: e.target.value };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const isSeller = userType === 'freelancer';
    let imgUrl = "";

    try {
      if (file) {
        imgUrl = await upload(file);
      }
      
      const userData = {
        ...user,
        img: imgUrl,
        isSeller: isSeller,
      };

      await request.post("/auth/register", userData);
      setLoading(false);
      navigate("/login");
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  if (!userType) {
    return (
      <div className="register-choice">
        <div className="container">
          <h1>Join as a Client or Freelancer</h1>
          <div className="options">
            <button onClick={() => setUserType('client')}>
              I'm a Client, hiring for a project
            </button>
            <button onClick={() => setUserType('freelancer')}>
              I'm a Freelancer, looking for work
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="register">
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <h1>Create a new {userType === 'client' ? 'Client' : 'Freelancer'} account</h1>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input name="username" type="text" placeholder="johndoe" onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input name="email" type="email" placeholder="email" onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input name="password" type="password" onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="profile-picture">Profile Picture</label>
            <input id="profile-picture" type="file" onChange={(e) => setFile(e.target.files[0])} />
          </div>
          <div className="form-group">
            <label htmlFor="country">Country</label>
            <input name="country" type="text" placeholder="Usa" onChange={handleChange} />
          </div>
          
          {userType === 'freelancer' && (
            <>
              <hr />
              <h2>Seller Information</h2>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input name="phone" type="text" placeholder="+1 234 567 89" onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="desc">Description</label>
                <textarea
                  placeholder="A short description of yourself and your services"
                  name="desc"
                  onChange={handleChange}
                ></textarea>
              </div>
            </>
          )}

          <button disabled={loading} type="submit">
            {loading ? "Registering..." : "Register"}
          </button>
          <div className="login-link">
            <span>Already have an account?</span>
            <Link to="/login" className="link">Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;