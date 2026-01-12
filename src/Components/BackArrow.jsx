import { Link } from "react-router-dom";

function BackArrow(){
    return(
        <>
        <Link className="back" to="/" aria-label="Back to Home">
        <span style={{fontSize:20}}>← Back</span>
        <span>Back</span>
        </Link>
        </>
    );
}

export default BackArrow