import { Link } from "react-router-dom";
import MyImage from './assets/IMG_3870.jpg';

function Hero(){
    return(
        <>
        <section className="section hero" id="home">
            <div className="left">
                <span className="badge">Available for Freelance</span>
                <h1>I build <span style={{color:'var(--primary)'}}>sleek</span> & <span style={{color:'var(--primary-2)'}}>Performant</span> web apps</h1>
                <p>
                    Full-Stack developer focused on Html, Css, JavaScript, React, Python, Node.js, FastAPI, Django, MongoDB, MYSQL, and delightful UI. I turn ideas into 
                    robust products.
                </p>
                <div className="actions">
                    <a href="/projects" className="cta">View My Work</a>
                    <a href="tel:+234 703900160" className="chip">Contact Me <span className="kbd">⌘K</span></a>
                </div>
            </div>
            <div className="pannel" aria-hidden>
                <img src={MyImage} alt="My Image" style={{display:'block', width: '100%',height:'100%', objectFit: 'cover', borderRadius: 50}}/>
            </div>
        </section>
        </>
    );
}

export default Hero