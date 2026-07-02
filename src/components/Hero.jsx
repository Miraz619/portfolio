import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faDownload } from "@fortawesome/free-solid-svg-icons";

function Hero() {
  return (
    <section id="home" className="bg-base-100">
      <div className="hero min-h-[calc(100vh-64px)] px-4 py-12 md:px-8">
        <div className="hero-content flex-col-reverse gap-10 lg:flex-row-reverse lg:gap-20">
          {/* Profile photo */}
          <div className="avatar">
            <div className="w-56 rounded-full ring ring-primary ring-offset-4 ring-offset-base-100 md:w-72">
              <img src="/profile.png" alt="Miraz Hossain" />
            </div>
          </div>

          {/* Hero text */}
          <div className="max-w-xl text-center lg:text-left">
            <p className="mb-3 text-lg font-semibold text-primary">
              Hello, I am
            </p>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Miraz Hossain
            </h1>

            <h2 className="mt-3 text-2xl font-semibold text-base-content/80 md:text-3xl">
              Full Stack Developer
            </h2>

            <p className="mt-5 text-base leading-7 text-base-content/70 md:text-lg">
              I build clean, responsive, and user-friendly full-stack web
              applications using React, JavaScript, Tailwind CSS, Node.js,
              Express.js, PostgreSQL, Prisma, and modern web tools.
            </p>

            {/* Resume button */}
            <div className="mt-8 flex justify-center lg:justify-start">
              <a
                href="/resume_miraz.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary rounded-full px-6 text-base shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <FontAwesomeIcon icon={faDownload} />
                Download Resume
              </a>
            </div>

            {/* Social links */}
            <div className="mt-7 flex justify-center gap-3 lg:justify-start">
              <a
                href="https://github.com/Miraz619"
                target="_blank"
                rel="noreferrer"
                className="btn btn-circle btn-outline"
                aria-label="GitHub"
              >
                <FontAwesomeIcon icon={faGithub} className="text-xl" />
              </a>

              <a
                href="https://www.linkedin.com/in/miraz-hossain-4839b1340/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-circle btn-outline"
                aria-label="LinkedIn"
              >
                <FontAwesomeIcon icon={faLinkedin} className="text-xl" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
