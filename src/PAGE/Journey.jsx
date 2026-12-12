const Journey = () => {
  const journeys = [
    {
      title: "Started Web Development",
      subtitle: "Self Learning • HTML & CSS",
      description:
        "Started my journey in web development by learning HTML and CSS. Built my first web pages and understood the fundamentals of frontend development.",
      date: "2025 – Present",
      color: "primary",
    },
    {
      title: "Frontend Development",
      subtitle: "JavaScript • React.js • Tailwind CSS",
      description:
        "Learned JavaScript, React.js and Tailwind CSS. Started building responsive websites and working on practical frontend projects.",
      date: "2025 – Present",
      color: "cyan",
    },
    {
      title: "Backend Development",
      subtitle: "Node.js • Express.js • MongoDB",
      description:
        "Started learning backend development, REST APIs, authentication, database management, file uploads and reusable middleware.",
      date: "2026 – Present",
      color: "primary",
    },
    {
      title: "Full Stack Projects",
      subtitle: "Frontend + Backend",
      description:
        "Combining frontend and backend technologies to build complete web applications and improve my problem-solving skills.",
      date: "Present",
      color: "cyan",
    },
  ];

  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-main px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="relative z-10 mx-auto max-w-[1100px]">
        {/* Heading */}
        <h2 className="mb-16 font-heading text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
          My Journey
        </h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute bottom-0 left-[7px] top-3 w-px bg-[#444444] sm:left-[10px]" />

          <div className="space-y-12">
            {journeys.map((item, index) => (
              <div
                key={index}
                className="relative grid grid-cols-[36px_1fr] gap-3 sm:grid-cols-[40px_1fr] sm:gap-4"
              >
                {/* Timeline Marker */}
                <div className="relative z-10 flex justify-start pt-2">
                  <div
                    className={`h-4 w-4 rounded-full border-[3px] bg-main sm:h-5 sm:w-5 ${
                      item.color === "cyan"
                        ? "border-cyan-400"
                        : "border-primary"
                    }`}
                  />
                </div>

                {/* Journey Card */}
                <div className="rounded-2xl border border-[#292929] bg-[#141414] p-5 transition-all duration-300 hover:border-primary hover:shadow-[0_8px_30px_var(--color-primary-glow)] sm:p-8 lg:p-10">
                  {/* Card Header */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                    <h3 className="font-heading text-xl font-bold text-white sm:text-2xl lg:text-3xl">
                      {item.title}
                    </h3>

                    <span className="shrink-0 font-mono text-xs text-gray-400 sm:text-sm lg:text-base">
                      {item.date}
                    </span>
                  </div>

                  {/* Subtitle */}
                  <p className="mt-5 text-base text-gray-400 sm:text-lg">
                    {item.subtitle}
                  </p>

                  {/* Description */}
                  <p className="mt-5 max-w-3xl text-sm leading-8 text-[#999999] sm:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
