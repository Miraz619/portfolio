import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-base-300 bg-base-200 px-4 py-8 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">
        <div className="text-center md:text-left">
          <a href="#home" className="text-xl font-bold">
            Miraz Hossain<span className="text-primary">.</span>
          </a>

          <p className="mt-2 text-sm text-base-content/60">
            © {currentYear} Miraz Hossain. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Miraz619"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="btn btn-circle btn-sm btn-ghost"
          >
            <FaGithub className="text-lg" />
          </a>

          <a
            href="https://www.linkedin.com/in/miraz-hossain-4839b1340/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="btn btn-circle btn-sm btn-ghost"
          >
            <FaLinkedin className="text-lg" />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="btn btn-circle btn-sm btn-primary"
          >
            <FaArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;