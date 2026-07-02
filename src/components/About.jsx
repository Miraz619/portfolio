
function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        {/* Left side */}
        <div>
          <p className="mb-2 font-semibold text-primary md:text-xl">ABOUT ME</p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Building my journey as a Full Stack Developer.
          </h2>

          <p className="mt-5 leading-7 text-base-content/70">
            I am Miraz Hossain, a passionate Full Stack Developer who enjoys
            building clean, responsive, and user-friendly web applications.
            I am currently learning and improving my skills in React,
            JavaScript, Node.js, Express.js, PostgreSQL, Prisma, Tailwind CSS,
            and modern web development tools.
          </p>

          <p className="mt-4 leading-7 text-base-content/70">
            I enjoy turning ideas into real projects, solving problems through
            code, and learning how frontend and backend technologies work
            together. My goal is to become a skilled developer who can build
            useful and reliable full-stack applications.
          </p>
        </div>

        {/* Right side */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="card bg-base-200 shadow-sm">
            <div className="card-body">
              <h3 className="card-title text-primary">My Focus</h3>
              <p>
                Building responsive websites and practical full-stack projects.
              </p>
            </div>
          </div>

          <div className="card bg-base-200 shadow-sm">
            <div className="card-body">
              <h3 className="card-title text-primary">What I Enjoy</h3>
              <p>
                Learning new technologies, solving problems, and improving UI.
              </p>
            </div>
          </div>

          <div className="card bg-base-200 shadow-sm sm:col-span-2">
            <div className="card-body">
              <h3 className="card-title text-primary">Outside Programming</h3>
              <p>
                I enjoy learning new things, exploring technology, and working
                on projects that help me grow as a developer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;