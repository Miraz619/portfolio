import About from "./components/About";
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

          <section id="education" className="py-16 md:py-20">
            <h2 className="text-3xl font-bold">Education</h2>
          </section>

          <section id="projects" className="py-16 md:py-20">
            <h2 className="text-3xl font-bold">Projects</h2>
          </section>

          <section id="contact" className="py-16 md:py-20">
            <h2 className="text-3xl font-bold">Contact</h2>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;