import React from 'react';
import { Link } from 'react-router-dom';
import "../styles/products.css";
import "../styles/skills.css";
import myImg from '../assets/IMG_3870.jpg';
import skills from '../Data/skills.js';

const SkillsPage = () => {
  return (
    <div className="skills-page fade-in">
      <div className="back-arrow">
        <Link className="back" to="/" aria-label="Back to Home">
          <span style={{ fontSize: 20, color: '#00bcd4' }}>← Back</span>
        </Link>
      </div>
      
      <section className="catalogue-cover">
        <div className="cover-left">
          <h1 className="cover-subtitle">SKILLS</h1>
          <h1 className="cover-title">EXPERTISE</h1>
          <p className="cover-desc">Design collection 2025-2026</p>
        </div>
        <div className="cover-right">
          <img
            src={myImg}
            alt="Profile"
            className="cover-image"
          />
        </div>
      </section>
      
      <section className="skills-grid-page">
        {skills.map((skill) => (
          <div key={skill.id} className="skill-card-large">
            <div
              style={{ backgroundColor: skill.color }}
              className="skill-icon-wrapper"
            >
              <img
                src={skill.icon}
                alt={skill.name}
                className="skill-icon"
              />
            </div>
            <div className="skill-content">
              <h3 className="skillname">{skill.name}</h3>
              <p className="skill-description">{skill.description}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default SkillsPage;