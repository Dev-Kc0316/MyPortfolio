import {Router,Routes, Route} from 'react-router-dom';
import Home from './Components/Pages/Home.jsx';
import ProductsPage from './Components/Pages/ProductsPage.jsx';
import Projects from './Components/Projects.jsx';
import SkillsPage from './Components/Pages/SkillsPage.jsx';
import MyjourneyPage from './Components/Pages/MyjourneyPage.jsx';
import AboutPage from './Components/Pages/AboutPage.jsx';
import ContactPage from './Components/Pages/ContactPage.jsx'

function App() {
  

  return (
    <>
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path='/projects' element={<Projects />}/>
      <Route path='/skills' element={<SkillsPage />}/>
      <Route path='/myjourney' element={<MyjourneyPage />} />
      <Route path='/about' element={<AboutPage />} />
      <Route path='/contact' element={<ContactPage />} />
     </Routes>
    </>
  );
}

export default App
