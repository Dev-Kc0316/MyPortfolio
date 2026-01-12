import projects from './Data/projects.js';
import React from 'react';
import { Link } from 'react-router-dom';
import "./styles/projects.css";


const Projects = () => {
    
    return(
        <div className="projects-page fade-in">
            
                <Link className="back" to="/" aria-label="Back to Home">
                <span style={{fontSize:20, color: '#00bcd4'}}>← Back</span>
                </Link>
            
            <h1 className="page-title">My Projects</h1>
            <p className="page-subtitle">
                Here's a selection of my recent work. Each project is built with care and attention to detail.
            </p>
            <div className="projects-grid">
                {projects.map((project, index)=> (
                    <div key={index} className='project-card slide-up'>
                        <img 
                        src={project.image} 
                        alt={project.title}
                        className='project-image' 
                        />
                        <div className="project-content">
                            <h2 className='project-title'>{project.title}</h2>
                            <p className="project-description">{project.description}</p>
                            <div className="project-links">
                                {project.demo && (
                                    <a href={project.demo} target='_blank' rel='noopener noreferrer'>Live Demo</a>
                                )}
                                {project.code && (
                                    <a href={project.code} target='_blank' rel='noopener noreferrer'>View Code</a>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Projects
