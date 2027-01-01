import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import IndustrialCertificates from './components/IndustrialCertificates';
import Projects from './components/Projects';
import Memories from './components/Memories';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';

function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Certificates />
        <IndustrialCertificates />
        <Projects />
        <Memories />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
