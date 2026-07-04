import { useEffect, useState } from "react";

function Navbar() {
  const navLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Education", link: "#education" },
    { name: "Contact", link: "#contact" },
  ];

  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.querySelector(item.link))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const getLinkClass = (item) => {
    const sectionId = item.link.slice(1);

    return activeSection === sectionId
      ? "text-violet-500 font-semibold after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:rounded-full after:bg-violet-500"
      : "text-base-content/70 hover:text-violet-500";
  };

  return (
    <div className="navbar sticky top-0 z-50 bg-base-100 px-4 shadow-sm md:px-8">
      <div className="navbar-start">
        {/* Mobile menu */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content z-[60] mt-3 w-52 rounded-box bg-base-100 p-2 shadow"
          >
            {navLinks.map((item) => (
              <li key={item.name}>
                <a
                  href={item.link}
                  onClick={() => setActiveSection(item.link.slice(1))}
                  className={`relative transition-colors duration-300 ${getLinkClass(
                    item
                  )}`}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Logo */}
        <a href="#home" className="btn btn-ghost text-xl font-bold">
          Miraz Hossain<span className="text-violet-500">.</span>
        </a>
      </div>

      {/* Desktop menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-medium">
          {navLinks.map((item) => (
            <li key={item.name}>
              <a
                href={item.link}
                onClick={() => setActiveSection(item.link.slice(1))}
                className={`relative transition-colors duration-300 ${getLinkClass(
                  item
                )}`}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Right side */}
      <div className="navbar-end gap-4">
        <input
          type="checkbox"
          value="synthwave"
          className="toggle theme-controller"
        />

        <a href="#contact" className="btn btn-primary btn-sm sm:btn-md">
          Hire Me
        </a>
      </div>
    </div>
  );
}

export default Navbar;