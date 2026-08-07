import { useState } from "react";
import {
  FaArrowRight,
  FaExternalLinkAlt,
  FaGithub,
  FaTimes,
} from "react-icons/fa";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    

   {
name: "GearUp",
type: "Full-Stack Sports Gear Rental Platform",
image: "/public/projects/gear.PNG",

description:
"A full-stack sports gear rental platform where customers can discover and rent equipment, providers can manage their gear listings, and admins can oversee platform operations.",

technologies: [
"Next.js",
"TypeScript",
"Tailwind CSS",
"shadcn/ui",
"Node.js",
"Express.js",
"Prisma",
"PostgreSQL",
"Stripe",
],

liveLink: "https://gearup-kohl.vercel.app/",
githubLink: "https://github.com/Miraz619/gearup-front",

overview:
"GearUp is a role-based sports gear rental platform that connects customers with local gear providers. Customers can browse and rent sports equipment, providers can manage their listings and rentals, and administrators can manage the overall platform.",

features: [
"JWT-based authentication with access and refresh tokens",
"Role-based access for Customer, Provider, and Admin",
"Dedicated dashboards for each user role",
"Browse sports gear by category",
"Search and explore available rental gear",
"Provider gear creation and management",
"Customer rental management",
"Online payment integration",
"Reviews and ratings",
"Admin management features",
"Responsive interface using shadcn/ui",
],

challenges: [
"Implementing secure role-based authentication",
"Managing access and refresh tokens",
"Building separate dashboards for three user roles",
"Integrating Next.js with a REST API backend",
"Managing rental and payment workflows",
"Handling relational data with Prisma and PostgreSQL",
],

futurePlans: [
"Add advanced search and filtering",
"Improve gear availability and booking management",
"Add provider earnings and analytics",
"Add rental notifications",
"Expand dashboard statistics and reporting",
],
},

    {
  name: "BookVerse",
  type: "Book Discovery & Reading List App",
  image: "/projects/bookverse.PNG",
  description:
    "A responsive book discovery app where users can browse books, view details, save books to reading lists, and sort saved books.",
  technologies: [
    "React",
    "React Router",
    "Tailwind CSS",
    "DaisyUI",
    "LocalStorage",
  ],
  liveLink: "https://bookverse32.netlify.app/",
  githubLink:
    "https://github.com/Miraz619/react-learning/tree/main/React%20Router/BookStore",

  overview:
    "A React-based book store application built to practice routing, page navigation, state handling, and browser storage.",

  features: [
    "Browse books from local JSON data",
    "View individual book details",
    "Add books to a Read List or Wishlist",
    "Sort saved books by rating and total pages",
    "Keep saved book data after refresh using LocalStorage",
    "Responsive navigation and tab-based interface",
  ],

  challenges: [
    "Managing navigation between multiple pages using React Router",
    "Keeping Read List and Wishlist data updated correctly",
    "Preventing duplicate books in saved lists",
    "Persisting user selections using LocalStorage",
    "Sorting book data without changing the original list incorrectly",
  ],

  futurePlans: [
    "Add book search and category filtering",
    "Connect the app to a real backend and database",
    "Add user authentication",
    "Add book reviews and ratings",
    "Add pagination for larger book collections",
  ],
},


{
  name: "DevPulse",
  type: "Internal Tech Issue & Feature Tracker API",
  image: "/projects/devpulse.png",
  description:
    "A secure backend API for internal software teams to manage issues, features, users, and role-based permissions.",

  technologies: [
    "Node.js",
    "Express.js",
    "TypeScript",
    "PostgreSQL",
    "JWT",
  ],

  liveLink: "https://devpulse-alpha-gold.vercel.app/",
  githubLink: "https://github.com/Miraz619/assignment-2",

  overview:
    "A backend REST API built for internal software teams to track issues and features while maintaining secure user access and role-based permissions.",

  features: [
    "User registration and login with JWT authentication",
    "Role-based authorization for contributors and maintainers",
    "Create, view, update, and delete internal issues",
    "Public issue browsing with protected update and delete actions",
    "PostgreSQL database with separate users and issues tables",
  ],

  challenges: [
    "Designing role-based permissions for different user types",
    "Protecting private routes using JWT authentication",
    "Writing raw SQL queries safely for users and issue operations",
    "Ensuring contributors can update only their own issues",
    "Restricting delete access to maintainers",
  ],

  futurePlans: [
    "Add issue filtering by type, status, and reporter",
    "Add pagination for large issue lists",
    "Add comments and activity history for each issue",
    "Add API documentation with Swagger",
    "Build a React dashboard frontend for the API",
  ],
},


  ];

  return (
    <section id="projects" className="py-16 md:py-24">
      {/* Section heading */}
      <div className="text-center">
        <p className="font-semibold tracking-wide text-primary">PROJECTS</p>

        <h2 className="mt-2 text-3xl font-bold md:text-4xl">
          Featured Projects
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base-content/70">
          A selection of projects that reflect my frontend and full-stack
          development journey.
        </p>
      </div>

      {/* Project cards */}
      <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.name}
            className="overflow-hidden rounded-2xl border border-base-300 bg-base-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            {/* Project image */}
            <img
              src={project.image}
              alt={`${project.name} preview`}
              className="aspect-video w-full object-cover object-top"
            />

            <div className="p-6">
              <p className="text-sm font-semibold text-primary">
                {project.type}
              </p>

              <h3 className="mt-1 text-2xl font-bold">{project.name}</h3>

              <p className="mt-3 leading-7 text-base-content/70">
                {project.description}
              </p>

              {/* Tech stack */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="badge rounded-full border-primary/25 bg-primary/10 px-3 py-3 text-xs font-semibold tracking-wide text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* External links */}
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm rounded-full border-base-300 bg-base-100 px-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-base-300 hover:shadow-md"
                >
                  <FaExternalLinkAlt />
                  Live Demo
                </a>

                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm rounded-full border-base-300 bg-base-100 px-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-base-300 hover:shadow-md"
                >
                  <FaGithub />
                  GitHub
                </a>
              </div>

              {/* Details button */}
              <div className="mt-6 flex justify-center">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="btn btn-primary btn-md rounded-full px-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  View Project Details
                  <FaArrowRight className="text-sm" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Project detail modal */}
      {selectedProject && (
        <div className="modal modal-open">
          <div className="modal-box max-h-[85vh] max-w-2xl overflow-y-auto rounded-2xl p-6 md:p-8">
            {/* Modal heading */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-primary">
                  {selectedProject.type}
                </p>

                <h3 className="mt-1 text-3xl font-bold">
                  {selectedProject.name}
                </h3>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="btn btn-circle btn-ghost btn-sm"
                aria-label="Close project details"
              >
                <FaTimes />
              </button>
            </div>

            {/* Modal image */}
            <img
              src={selectedProject.image}
              alt={`${selectedProject.name} preview`}
              className="mt-6 aspect-video w-full rounded-xl border border-base-300 object-cover object-top"
            />

            {/* Overview */}
            <div className="mt-7">
              <h4 className="text-xl font-bold">Overview</h4>

              <p className="mt-3 leading-7 text-base-content/70">
                {selectedProject.overview}
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-base-content/70">
                {selectedProject.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            {/* Tech stack */}
            <div className="mt-7">
              <h4 className="text-xl font-bold">Technology Stack</h4>

              <div className="mt-3 flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="badge rounded-full border-primary/25 bg-primary/10 px-4 py-3 text-sm font-semibold text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Challenges */}
            <div className="mt-7">
              <h4 className="text-xl font-bold">Challenges Faced</h4>

              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-base-content/70">
                {selectedProject.challenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
            </div>

            {/* Future plans */}
            <div className="mt-7">
              <h4 className="text-xl font-bold">Future Improvements</h4>

              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-base-content/70">
                {selectedProject.futurePlans.map((plan) => (
                  <li key={plan}>{plan}</li>
                ))}
              </ul>
            </div>

            {/* Modal links */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={selectedProject.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary rounded-full px-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <FaExternalLinkAlt />
                Live Demo
              </a>

              <a
                href={selectedProject.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn rounded-full border-base-300 bg-base-100 px-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-base-300 hover:shadow-md"
              >
                <FaGithub />
                GitHub Repository
              </a>
            </div>
          </div>

          {/* Click outside to close */}
          <div
            className="modal-backdrop"
            onClick={() => setSelectedProject(null)}
          >
            <button aria-label="Close modal">close</button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;