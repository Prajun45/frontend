import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Admin from './components/Admin';

function App() {
  return (
    <Router>
      <div className="bg-slate-950 min-h-screen selection:bg-blue-500/30">
        <Routes>
          <Route path="/" element={
            <>
              <Navbar />
              <main>
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Skills />
                <Certificates />
                <Contact />
              </main>

              <footer className="py-8 text-center text-slate-500 text-sm border-t border-white/5 mt-10">
                <p>© {new Date().getFullYear()} Prajun Acharya. All rights reserved.</p>
              </footer>
            </>
          } />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
