import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/about.css';
import aboutImg from '../assets/IMG_8020.JPG';

const AboutPage = () => {
    return(
        <div className="about-page fade-in">
           <div className="back-arrow">
                <Link className="back" to="/" aria-label="Back to Home">
                <span style={{fontSize:20, color: '#00bcd4'}}>← Back</span>
                </Link>
            </div>
            <header className='about-header'>
                <h1 className="about-title">About Me</h1>
                <p className="about-subtitle">A quick introduction to who i am</p>
            </header>

            <div className="about-container">
                <img src={aboutImg} alt="About me" className='about-image'/>

                <div className="about-text">
                    <p>
                        Hi, I'm <strong>Ikeh Kenechukwu Emmanuel</strong>, a passionate FullStack Developer dedicated to crafting clean, and 
                        engaging digital experiences. My work blends modern design with solid engineering, ensuring everything I build is both visually appealing
                        and highly reliable.
                    </p>

                    <p>
                        I specialize in both front-end and back-end development, working with technologies like React, JavaScript, Python and MongoDB. 
                        I love tackling challenges, learning continuously, and collaborating on projects that make a real impact.
                    </p>

                    <p>
                        When I'm not coding, you'll often find me exploring new tools, reading about emerging trends in tech,
                        or brainstorming ideas for my next project.
                        I'm always excited to grow and share my journey with others. 
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AboutPage;