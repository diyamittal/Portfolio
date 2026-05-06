import './App.css';
import Navbar from './components/js/Navbar';
import Hero from './components/js/Hero';
import About from './components/js/About';
import Skills from './components/js/Skills';
import Projects from './components/js/Projects';
import Experience from './components/js/Experience';
import Contact from './components/js/Contact';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <footer className="footer">
        <p>© 2025 Diya Mittal. Built with React.</p>
      </footer>
    </div>
  );
}

export default App;
