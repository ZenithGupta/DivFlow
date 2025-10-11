import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import request from "../../utils/request.utils";
import "./PostJob.scss";

const PostJob = () => {
  const [job, setJob] = useState({
    title: "",
    desc: "",
    budget: 0,
    deliveryTime: 0,
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setJob((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
    await request.post("http://localhost:8080/api/jobs", job);
      setLoading(false);
      navigate("/my-jobs");
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="post-job">
      <div className="form-container">
        <h1>Post a New Job</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Job Title</label>
            <input name="title" type="text" placeholder="e.g. I need a modern logo for my startup" onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="desc">Description</label>
            <textarea name="desc" placeholder="Describe your project in detail..." onChange={handleChange}></textarea>
          </div>
          <div className="form-group">
            <label htmlFor="budget">Budget ($)</label>
            <input name="budget" type="number" min="5" onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="deliveryTime">Delivery Time (in days)</label>
            <input name="deliveryTime" type="number" min="1" onChange={handleChange} />
          </div>
          <button disabled={loading} type="submit">{loading ? "Posting..." : "Post Job"}</button>
        </form>
      </div>
    </div>
  );
};

export default PostJob;