import React from "react";
import { Link } from "react-router-dom";
import "./ProjectCard.scss";

const ProjectCard = ({ item }) => {
  return (
    <Link to={`/project/${item.id}`} className="link">
      <div className="project-card">
        <img src={item.img} alt={item.cat} />
        <div className="info">
          <img src={item.pp} alt={item.username} />
          <div className="texts">
            <h2>{item.cat}</h2>
            <span>by {item.username}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;