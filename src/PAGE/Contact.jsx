import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, subject, message } = formData;

    const mailtoLink = `mailto:your-email@example.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )}`;

    window.location.href = mailtoLink;

    setStatus("Your email application is opening...");
  };

  const contactInfo = [
    {
      label: "EMAIL",
      value: "daudkhan6211@gmail.com",
      href: "mailto:daudkhan6211@gmail.com",
    },
    {
      label: "LOCATION",
      value: "India",
      href: "https://www.google.co.in/maps/place/Kabristan/@26.3710875,80.7547478,17z/data=!3m1!4b1!4m6!3m5!1s0x399c7709fd0f3e87:0xd5cc5305c139fc34!8m2!3d26.3710875!4d80.7573281!16s%2Fg%2F11sk3frbj7?entry=ttu&g_ep=EgoyMDI2MTEwMS4wIKXMDSoASAFQAw%3D%3D",
    },
    {
      label: "AVAILABILITY",
      value: "Open to opportunities",
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-main px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="relative z-10 mx-auto max-w-[1100px]">
        {/* Section Label */}
        <div className="mb-8 inline-flex rounded-full border border-cyan-900/70 bg-cyan-950/40 px-7 py-4">
          <span className="font-mono text-base text-gray-400">
            {"<contact>"}
          </span>
        </div>

        {/* Heading */}
        <h2 className="font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          Let's work
          <br />
          <span className="text-primary">together.</span>
        </h2>

        <p className="mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">
          Have a project idea, a question or just want to connect? Feel free to
          send me a message.
        </p>

        {/* Contact Layout */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          {/* Left Side */}
          <div>
            <h3 className="font-heading text-2xl font-bold text-white">
              Contact Information
            </h3>

            <p className="mt-4 text-sm leading-8 text-[#999999] sm:text-base">
              I'm always interested in learning, collaborating and exploring new
              opportunities in web development.
            </p>

            {/* Contact Details */}
            <div className="mt-10 space-y-7">
              {contactInfo.map((item) => (
                <div key={item.label}>
                  <p className="font-mono text-xs tracking-widest text-gray-500">
                    {item.label}
                  </p>

                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-2 inline-block break-all text-base text-white transition-colors hover:text-primary sm:text-lg"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-2 text-base text-white sm:text-lg">
                      {item.value}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-12">
              <p className="font-mono text-xs tracking-widest text-gray-500">
                FIND ME ONLINE
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="https://github.com/nnmm73167-lang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#333333] bg-[#141414] px-5 py-3 font-mono text-sm text-gray-400 transition-all hover:border-primary hover:text-primary"
                >
                  GitHub ↗
                </a>

                <a
                  href="https://www.linkedin.com/in/daud-khan-883865355/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#333333] bg-[#141414] px-5 py-3 font-mono text-sm text-gray-400 transition-all hover:border-primary hover:text-primary"
                >
                  LinkedIn ↗
                </a>

                <a
                  href="https://instagram.com/daudk4273"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#333333] bg-[#141414] px-5 py-3 font-mono text-sm text-gray-400 transition-all hover:border-primary hover:text-primary"
                >
                  Instagram ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="rounded-2xl border border-[#292929] bg-[#141414] p-6 sm:p-8">
            <h3 className="font-heading text-2xl font-bold text-white">
              Send Me a Message
            </h3>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {/* Name and Email */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block font-mono text-xs text-gray-400"
                  >
                    YOUR NAME
                  </label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-[#333333] bg-[#0a0a0a] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-xs text-gray-400"
                  >
                    YOUR EMAIL
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-[#333333] bg-[#0a0a0a] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-primary"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block font-mono text-xs text-gray-400"
                >
                  SUBJECT
                </label>

                <input
                  id="subject"
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  className="w-full rounded-lg border border-[#333333] bg-[#0a0a0a] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-primary"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block font-mono text-xs text-gray-400"
                >
                  YOUR MESSAGE
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-lg border border-[#333333] bg-[#0a0a0a] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-primary"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-6 py-4 font-heading text-base font-bold text-black transition-all duration-300 hover:bg-primary-hover hover:shadow-[0_8px_25px_var(--color-primary-glow)]"
              >
                Send Message
                <span>↗</span>
              </button>

              {status && (
                <p className="text-center text-sm text-primary">{status}</p>
              )}
            </form>
          </div>
        </div>

        {/* Closing Label */}
        <div className="mt-12 font-mono text-base text-gray-500">
          {"</contact>"}
        </div>
      </div>
    </section>
  );
};

export default Contact;
