import { useState } from "react";
import {
  FaHtml5,
  FaCss3,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaNpm,
} from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { IoLogoJavascript, IoLogoVercel } from "react-icons/io5";
import { BsTypescript } from "react-icons/bs";
import {
  SiDaisyui,
  SiExpress,
  SiPrisma,
  SiPostgresql,
  SiMysql,
  SiPostman,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";
import { TbBrandVite } from "react-icons/tb";

function Skills() {
  const [activeTab, setActiveTab] = useState("Frontend");

  const skillsByCategory = {
    Frontend: [
      { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3, color: "#1572B6" },
      { name: "JavaScript", icon: IoLogoJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: BsTypescript, color: "#3178C6" },
      { name: "React", icon: FaReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: RiTailwindCssFill, color: "#38BDF8" },
      { name: "DaisyUI", icon: SiDaisyui, color: "#5A0EF8" },
    ],

    Backend: [
      { name: "Node.js", icon: FaNodeJs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#000000" },
      { name: "Prisma ORM", icon: SiPrisma, color: "#2D3748" },
    ],

    Database: [
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
],
Tools: [
  { name: "Git", icon: FaGitAlt, color: "#F05032" },
  { name: "GitHub", icon: FaGithub, color: "#181717" },
  { name: "VS Code", icon: VscVscode, color: "#007ACC" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37" },
  { name: "npm", icon: FaNpm, color: "#CB3837" },
  { name: "Vite", icon: TbBrandVite, color: "#646CFF" },
  { name: "Vercel", icon: IoLogoVercel, color: "#000000" },
],
  };

  const tabs = ["Frontend", "Backend", "Database", "Tools"];
  const currentSkills = skillsByCategory[activeTab];

  return (
    <section id="skills" className="py-16 md:py-24">
      <div className="text-center">
        <p className="font-semibold tracking-wide text-primary">MY SKILLS</p>

        <h2 className="mt-2 text-3xl font-bold md:text-4xl">
          Technologies I Work With
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base-content/70">
          Technologies I use to build responsive and full-stack web
          applications.
        </p>
      </div>

      {/* Tabs */}
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`btn rounded-full px-6 ${
              activeTab === tab ? "btn-primary" : "btn-outline"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Skills area */}
      <div className="mt-10 min-h-64">
        {currentSkills.length > 0 ? (
          <div className="mx-auto flex max-w-[44rem] flex-wrap justify-center gap-5">
            {currentSkills.map((skill) => {
              const Icon = skill.icon;

              return (
                <div
                  key={skill.name}
                  className="group flex w-[calc(50%-0.625rem)] flex-col items-center justify-center rounded-xl border border-base-300 bg-base-200 p-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg sm:w-[calc(33.333%-0.834rem)] md:w-40"
                >
                  <Icon
                    className="text-5xl transition-transform duration-300 group-hover:scale-110"
                    style={{ color: skill.color }}
                  />

                  <p className="mt-4 text-center font-semibold">
                    {skill.name}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex min-h-52 items-center justify-center rounded-xl border border-dashed border-base-300 bg-base-200">
            <p className="text-base-content/60">
              {activeTab} skills will be added next.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Skills;