import React, { useRef, useEffect, useState} from "react";
import './styles/myjourney.css';



export default function Myjourney({ item, index}) {
    const ref = useRef();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setVisible(entry.isIntersecting),
            { threshold: 0.2 }
        );
        if(ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return(
        <div 
        ref={ref}
        className={`timeline-item ${visible ? "visible" : ""} ${index % 2 === 0 ? "left" : "right"}`}>
            <div className="dot"></div>
            <div className="content">
                <div className="icon">
                   
                     </div>
                <h3>
                     <img 
                    src={item.icon}
                    alt={`${item.role} icon`} 
                     className="role-icon"
                     />
                    {item.role}</h3>
                <span className="company">{item.company}</span>
                <span className="period">{item.period}</span>
                <p>{item.description}</p>
            </div>
        </div>
    );

} 
