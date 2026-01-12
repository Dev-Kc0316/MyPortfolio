import Nav from '../Nav.jsx';
import Hero from '../Hero.jsx';
import { Link } from 'react-router-dom';

function Home(){
    return(
        <>
        <Nav />
        <Hero />
        <section className=''>

        </section>

        <section className='section' style={{marginTop:100}} id='briefs'>
            <h2 style={{marginTop:0}}>Explore 🌐</h2>
            <div className="briefs">
                <div className="brief">
                    <h3>Projects</h3>
                <p>See featured work and case studies.</p>
                <Link to="/projects" className='cta'>Open Projects</Link>
                </div>
                <div className="brief">
                    <h3>Skills</h3>
                    <p>Stack, tools, and capabilities.</p>
                    <Link to="/skills" className='cta'>Open Skills</Link>
                </div>
                <div className="brief">
                    <h3>My Journey</h3>
                    <p>Timeline of my journey and what i learnt</p>
                    <Link to="/myjourney" className='cta'> Open Myjourney</Link>
                </div>
            </div>
        </section>
        </>
    );
}

export default Home