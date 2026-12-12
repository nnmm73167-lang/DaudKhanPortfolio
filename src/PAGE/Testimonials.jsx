const Testimonials = () => {
  const testimonials = [
    {
      name: "Alex Morgan",
      role: "Frontend Developer",
      image: "https://i.pravatar.cc/150?img=12",
      rating: 5,
      message:
        "Working together was a great experience. The website was clean, responsive and delivered with great attention to detail.",
    },
    {
      name: "Sarah Johnson",
      role: "Small Business Owner",
      image: "https://i.pravatar.cc/150?img=47",
      rating: 5,
      message:
        "The design was modern and easy to use. Communication was smooth and the final result matched our expectations.",
    },
    {
      name: "David Wilson",
      role: "Project Collaborator",
      image: "https://i.pravatar.cc/150?img=33",
      rating: 5,
      message:
        "A dedicated developer with a strong learning mindset. The project was well structured and worked smoothly across devices.",
    },
  ];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-main px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="relative z-10 mx-auto max-w-[1100px]">
        {/* Section Label */}
        <div className="mb-8 inline-flex rounded-full border border-cyan-900/70 bg-cyan-950/40 px-7 py-4">
          <span className="font-mono text-base text-gray-400">
            {"<testimonials>"}
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          What people
          <br />
          <span className="text-primary">say about me.</span>
        </h2>

        <p className="mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">
          Feedback and experiences from people I've worked and collaborated
          with.
        </p>

        {/* Testimonial Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="group flex flex-col rounded-2xl border border-[#292929] bg-[#141414] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-primary hover:shadow-[0_8px_30px_var(--color-primary-glow)]"
            >
              {/* Quote Icon */}
              <div className="font-heading text-5xl font-bold leading-none text-primary">
                “
              </div>

              {/* Message */}
              <p className="mt-4 flex-1 text-sm leading-8 text-muted">
                {item.message}
              </p>

              {/* Rating */}
              <div className="mt-6 flex gap-1">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <span key={i} className="text-lg text-primary">
                    ★
                  </span>
                ))}
              </div>

              {/* Divider */}
              <div className="my-5 border-t border-[#292929]" />

              {/* User Info */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-12 w-12 rounded-full border border-[#444444] object-cover"
                />

                <div>
                  <h3 className="font-heading text-base font-semibold text-white">
                    {item.name}
                  </h3>

                  <p className="mt-1 font-mono text-xs text-gray-500">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Closing Label */}
        <div className="mt-10 font-mono text-base text-gray-500">
          {"</testimonials>"}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
