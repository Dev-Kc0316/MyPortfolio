import portfolioImg from '../assets/portfolio.png';
import ecommerceImg from '../assets/e-commerce.png';
import taskManagerImg from '../assets/taskmanager.jpeg';
import weatherdashboardImg from '../assets/weatherdashboard.jpeg'

const projects = [
    {
        title: "Portfolio Website",
        description: "A personal portfolio site showcasing my work, skills,and contact informations.",
        image: portfolioImg,
        demo: "https://example.com/portfolio",
        code: "https://github.com/Dev-Kc0316/MyPortfolio"
    },
    {
        title: "E-commerce Store",
        description: "A full-stack onine store with product listings, cart functionality, and checkout integration.",
        image: ecommerceImg,
        demo: "https://example.com/store",
        code: "https://github.com/Dev-Kc0316/ecommerce-store",
    },
    {
        title: "Task Manager App",
        description: "React-based task management app with drag-and-drop, due dates, and MongoDB backend.",
        image: taskManagerImg,
        demo: "https://example.com/taskmanager",
        code: "https://github.com/Dev-Kc0316/task-manager",
    },
    {
        title: "Weather DashBoard",
        description: "A weather dashboard using OpenWeather API to show current conditions and 5-day forecasts.",
        image: weatherdashboardImg,
        demo: "https://example.com/weather",
        code: "https://github.com/username/weather-dashboard",
    },

];

export default projects;