import './skills.css';
import React from 'react';
import skills from './Data/skills';
import '../styles/skills.css'

function Skills(){
    return(
        <section className="skills-section">
            <h2 className="skills-heading">Skills</h2>
            <div className="skills-grid">
                {skills.map((skills) => (
                    <div key={skills.id} className="skill-card">
                        <div className="skill-icon-wrapper" style={{backgroundColor: skills.color,}}>
                            <img 
                            src={skills.icon} 
                            alt={skills.name} 
                            className='skill-icon'
                            />
                        </div>
                        <span className="skill-name">{skills.name}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Skills;