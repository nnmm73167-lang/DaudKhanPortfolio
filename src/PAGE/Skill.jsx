import { useState } from "react";

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Frontend", "Backend", "Tools"];

  const skills = [
    {
      name: "HTML5",
      category: "Frontend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
    {
      name: "CSS3",
      category: "Frontend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },
    {
      name: "JavaScript",
      category: "Frontend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
      name: "React.js",
      category: "Frontend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "Tailwind CSS",
      category: "Frontend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
    {
      name: "Node.js",
      category: "Backend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "Express.js",
      category: "Backend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    },
    {
      name: "MongoDB",
      category: "Backend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    },
    {
      name: "Redis",
      category: "Backend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
    },
    {
      name: "Git",
      category: "Tools",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
    {
      name: "GitHub",
      category: "Tools",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    },
    {
      name: "VS Code",
      category: "Tools",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
    },
  ];

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative min-h-screen overflow-hidden bg-main px-5 py-20 sm:px-8 lg:px-12"
    >
      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #252525 1px, transparent 1px),
            linear-gradient(to bottom, #252525 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Background Glow */}
      <div className="pointer-events-none absolute right-[10%] top-10 h-96 w-96 rounded-full bg-[var(--color-primary)] opacity-[0.08] blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1100px]">
        {/* Section Label */}
        <div className="mb-8 inline-flex rounded-full border border-cyan-900/70 bg-cyan-950/40 px-7 py-4">
          <span className="font-mono text-base text-gray-400">
            {"<skills>"}
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          Technologies I
          <br />
          <span className="text-primary">work with.</span>
        </h2>

        <p className="mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">
          Technologies and tools I use to build modern, responsive and scalable
          web applications.
        </p>

        {/* Category Buttons */}
        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-6 py-3 font-mono text-sm transition-all duration-300 ${
                activeCategory === category
                  ? "border-primary bg-primary text-black"
                  : "border-[#292929] bg-[#141414] text-gray-400 hover:border-primary hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Cards */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="group flex min-h-[160px] flex-col items-center justify-center rounded-2xl border border-[#292929] bg-[#141414] px-4 py-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_8px_30px_var(--color-primary-glow)] sm:min-h-[180px]"
            >
              {/* Technology Logo */}
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#1c1c1c] p-3 transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                <img
                  src={skill.logo}
                  alt={`${skill.name} logo`}
                  loading="lazy"
                  className={`h-full w-full object-contain ${
                    skill.name === "GitHub" ? "brightness-0 invert" : ""
                  }`}
                />
              </div>

              {/* Technology Name */}
              <h3 className="mt-5 font-heading text-base font-semibold text-white transition-colors group-hover:text-primary sm:text-lg">
                {skill.name}
              </h3>

              {/* Category */}
              <p className="mt-2 font-mono text-xs text-gray-500">
                {skill.category}
              </p>
            </div>
          ))}
        </div>

        {/* Closing Label */}
        <div className="mt-10 font-mono text-base text-gray-500">
          {"</skills>"}
        </div>
      </div>
    </section>
  );
};

export default Skills;
