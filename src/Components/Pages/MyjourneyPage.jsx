import React from "react";
import { Link } from "react-router-dom";
import experience from "../Data/myjourney.js";
import TimelineItem from "../Myjourney.jsx";
import "../styles/myjourney.css";


export default function MyjourneyPage() {
    return(
        <section className="experience">
            <div className="back-arrow">
            <Link className="back" to="/" aria-label="Back to Home">
            <span style={{fontSize:20, color: '#00bcd4'}}>← Back</span>
            </Link>
            </div>

            <h1 className="title">My Journey</h1>
            <div className="timeline">
                {experience.map((item, i) => (
                    <TimelineItem key={i} item={item} index={i} />
                ))}
                <div className="line"></div>
            </div>

            
        </section>
    )
}

