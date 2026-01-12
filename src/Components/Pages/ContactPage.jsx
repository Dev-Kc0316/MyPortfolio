import React from "react";
import Contact from "../Contact";
import "../styles/contact.css";
import githubIcon from "../../icons/githubLink.png"
import whatsappIcon from "../../icons/whatsapp.png"
import linkedinIcon from "../../icons/linkedin.png"
import xIcon from "../../icons/X.png"
import { Link } from 'react-router-dom';

const ContactPage = () => {
  return (
    <div className="contact-page fade-in" aria-live="polite">
      
        <Link className="back" to="/" aria-label="Back to Home">
        <span style={{fontSize:20, color: '#00bcd4'}}>← Back</span>
        </Link>
      
      <h1 className="page-title">Contact Me</h1>
      <p className="page-subtitle">Feel free to reach out! I'll get back to you as soon as possible.</p>

      <Contact /> 

      <div className="socials" aria-label="social links">
        <a href="https://github.com/Dev-Kc0316" target="_blank" rel="noopener noreferrer"> <img src={githubIcon} alt="Github" /></a>
        <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer"> <img src={linkedinIcon} alt="Linkedin" /></a>
        <a href="https://twitter.com/beardev_1603" target="_blank" rel="noopener noreferrer"> <img src={xIcon} alt="X" /></a>
        <a href="https://wa.link/m9gvvs" target="_blank" rel="noopener noreferrer"> <img src={whatsappIcon} alt="Whatsapp" /></a>
      </div>
    </div>
  );
};

export default ContactPage;