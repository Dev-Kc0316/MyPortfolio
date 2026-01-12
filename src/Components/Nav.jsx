import { Link } from "react-router-dom";

function Nav(){
    return(
        <>
        <Link to="/" className="chip" style={{marginBottom:10, marginTop: 3,}}><strong> MyPortolio</strong></Link>
        <div className="nav-links">
            <Link className="badge" to="/projects">Projects</Link>
            <Link className="badge" to="/products">Products</Link>
            <Link className="badge" to="/skills">Skills</Link>
            <Link className="badge" to="/myjourney">Myjourney</Link>
            <Link className="badge" to="/about">About Me</Link>
            <Link className="badge" to="/contact">Contact</Link>
        </div>
        </>
    );
}

export default Nav