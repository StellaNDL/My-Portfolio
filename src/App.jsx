import Hero from "./components/Hero/Hero.jsx";
import Projects from "./components/Projects/Projects.jsx";
import About from "./components/About/About.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
import BackToTop from "./components/BackToTop/BackToTop.jsx";
import CV from "./components/CV/CV.jsx"

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <CV />
      <Contact />
      <BackToTop />
    </>
  );
}

export default App;