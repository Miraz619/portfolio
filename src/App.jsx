import About from "./components/About";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Skills from "./components/Skill";

function App() {
  return (
    <div  className="min-h-screen bg-base-200 lg:px-6">
      
      <div className="mx-auto min-h-screen w-full max-w-4/5 bg-base-100 lg:rounded-2xl lg:shadow-xl">
        <Navbar />

        <main className="px-4 md:px-8">
          <Hero />

          <About></About>

        <Skills></Skills>

          <Education></Education>

          <section id="projects" className="py-16 md:py-20">
            <h2 className="text-3xl font-bold">Projects</h2>
          </section>

          <Contact></Contact>
        </main>
      </div>
    </div>
  );
}

export default App;