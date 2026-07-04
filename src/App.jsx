import About from "./components/About";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skill";

function App() {
  return (
    <div className="min-h-screen bg-base-200 lg:px-6">
      <div className="mx-auto min-h-screen w-full max-w-4/5 bg-base-100 lg:rounded-2xl lg:shadow-xl">
        <Navbar />

        <main className="px-4 md:px-8">
          <Hero />

          <About></About>

          <Skills></Skills>
          <Projects></Projects>
          <Education></Education>

          <Contact></Contact>
          <Footer></Footer>
        </main>
      </div>
    </div>
  );
}

export default App;
