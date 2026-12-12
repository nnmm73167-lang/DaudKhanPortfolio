import { useEffect, useState } from "react";
import api from "../lib/axios";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  async function FetchProject() {
    try {
      const res = await api.get("/api/projects");
      const list = Array.isArray(res) ? res : (res?.data ?? res?.data?.data);
      setProjects(Array.isArray(list) ? list : []);
      console.log("hi evry one")
    } catch (err) {
      console.log(err);
      setProjects([]);
    }
  }

  useEffect(() => {
    FetchProject();
  }, []);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-main px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="relative z-10 mx-auto max-w-[1100px]">
        {/* Section Label */}
        <div className="mb-8 inline-flex rounded-full border border-cyan-900/70 bg-cyan-950/40 px-7 py-4">
          <span className="font-mono text-base text-gray-400">
            {"<projects>"}
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          Things I've
          <br />
          <span className="text-primary">built so far.</span>
        </h2>

        <p className="mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">
          A collection of projects where I turn ideas into functional and
          responsive web experiences.
        </p>

        {/* Project Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project._id || project.id}
              className="group overflow-hidden rounded-2xl border border-[#292929] bg-[#141414] transition-all duration-300 hover:-translate-y-2 hover:border-primary hover:shadow-[0_8px_30px_var(--color-primary-glow)]"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-transparent" />
              </div>

              {/* Project Details */}
              <div className="p-5 sm:p-6">
                <h3 className="font-heading text-xl font-bold text-white transition-colors group-hover:text-primary">
                  {project.title}
                </h3>

                <p className="mt-3 min-h-[84px] text-sm leading-7 text-muted">
                  {project.description}
                </p>

                {/* Technologies (sirf tab dikhega jab data mein tech ho) */}
                {project.tech?.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-[#333333] bg-[#1c1c1c] px-3 py-1.5 font-mono text-xs text-gray-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                )}

                {/* Link */}
                <div className="mt-7 flex items-center gap-5 border-t border-[#292929] pt-5">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-sm text-primary transition-colors hover:text-white"
                  >
                    Live Demo
                    <span>↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Closing Label */}
        <div className="mt-10 font-mono text-base text-gray-500">
          {"</projects>"}
        </div>
      </div>
    </section>
  );
};

export default Projects;
