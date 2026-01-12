import React from "react";
import jsIcon from '../../icons/javascript.png';
import reactIcon from '../../icons/react.png'
import pythonIcon from '../../icons/python.png';
import bootstrapIcon from '../../icons/bootstrap.png';
import githubIcon from '../../icons/github.png';
import htmlIcon from '../../icons/html.png';
import cssIcon from '../../icons/css.png';
import databaseIcon from '../../icons/mongodb.png';


const skills = [
    {
        id: 1,
        name: "JavaScript",
        description: "Expert in Es6+, DOM manipulation, async programming, and modern frameworks.",
        level: "Beginer",
        icon: jsIcon, 
        color: "#f7df1e",
    },

    {
        id: 2,
        name: "React",
        description: "Building responsive, performant, and maintainable web applications using React.js.",
        level: "Beginer",
        icon: reactIcon, 
        color: "#61dafb",
    },

    {
        id: 3,
        name: "Python",
        description: "Backend development with Django, APIs, and real-time applications.",
        level: "Beginer",
        icon: pythonIcon,
        color: "#306998", 
    },

    {
        id: 4,
        name: "Bootstrap",
        description: "Fast UI development with utility-first CSS styling.",
        level: "Beginer",
        icon: bootstrapIcon, 
        color: "#563d7c",
    },

    {
        id: 5,
        name: "GitHub",
        description: "Branching strategies, and collaborative workflows.",
        level: "Beginer",
        icon: githubIcon, 
    },
    
    {
        id: 6,
        name: "Html",
        description: "Structure and Content of webpages using elements and tags.",
        level: "Advance",
        icon: htmlIcon, 
        color: "#e34f26",
    },

    {
        id: 7,
        name: "Css",
        description: "Styling, Layout, and Responsive designs.",
        level: "Advance",
        icon: cssIcon, 
        color: "#2965f1",
    },

    {
        id: 8,
        name: "Database",
        description: "Structured data storage and retrieval systems.",
        level: "Beginer",
        icon: databaseIcon, 
        color: "#ffffffff",
    },

];

export default skills;