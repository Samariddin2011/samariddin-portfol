import './App.css';
import AboutCompiler from './Pages/About';
import ContactCompiler from './Pages/Contact';
import HomeCompiler from './Pages/Home';
// import NavbarCompiler from './Components/Navbar';
// import ProjectCompiler from './Pages/Project';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Link } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      {/* <NavbarCompiler /> */}
      <Router>
          <nav className='nav-size'>
            <li className='portfol'>Portfolio</li> <div className='nav-item'>
        <Link className='nav-bar' to="/">Home</Link>
        <Link className='nav-bar' to="/about">About</Link>
        {/* <Link className='nav-bar' to="/project">Project</Link> */}
        <Link className='nav-bar' to="/contact">Contact</Link></div>
      </nav>
      
      <Routes>
        <Route path="/" element={<HomeCompiler />} />
        <Route path="/about" element={<AboutCompiler />} />
        <Route path="/contact" element={<ContactCompiler />} />
        {/* <Route path="/project" element={<ProjectCompiler />}/> */}
      </Routes>
    </Router>

    </div>
  );
}

export default App;
