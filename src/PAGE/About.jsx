import React, { useEffect, useState } from "react";
import api from "../lib/axios";

const About = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  // const API = "http://localhost:5000/api/profile";
  const featchProfile = async () => {
    try {
      const response = await api.get("/api/profile");
      if (response.data.success) {
        setProfile(response.data.data[0]);
        setLoading(false);
        // console.log(response.data)
      }
      // console.log(result);
    } catch (err) {
      console.log("err", err);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    featchProfile();
  }, []);
  const stats = [
    {
      number: profile?.totalProject ?? "0",
      label: "PROJECTS BUILT",
    },
    {
      number: "100%",
      label: "RESPONSIVE DESIGN",
    },
    {
      number: profile?.hourlyReply ?? "24",
      label: "HOUR REPLY TIME",
    },
    {
      number: "∞",
      label: "DRIVE TO LEARN",
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-main px-5 py-16 sm:px-8 lg:px-12"
    >
      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #252525 1px, transparent 1px),
            linear-gradient(to bottom, #252525 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-cyan-500/[0.05] blur-[100px]" />

      <div className="relative z-10 mx-auto grid max-w-[1100px] grid-cols-1 items-stretch gap-10 py-4 md:grid-cols-[1.1fr_1fr] md:gap-8 lg:gap-12">
        {/* LEFT SIDE */}
        <div className="flex min-w-0 flex-col justify-center">
          {/* About Label */}
          <div className="mb-10">
            <span className="inline-flex items-center gap-3 rounded-full border border-cyan-900/70 bg-cyan-950/40 px-7 py-4 font-mono text-base text-gray-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              {"<about>"}
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-heading text-4xl font-extrabold leading-[1.2] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Built on
            <br />
            <span className="text-primary">fundamentals,</span>
            <br />
            not shortcuts.
          </h2>

          {/* Description */}
          <p className="mt-7 max-w-[600px] font-body text-base leading-[2] text-[#999999] sm:text-lg lg:text-xl">
            I love crafting interfaces that work beautifully on every screen. I
            enjoy exploring new technologies, solving problems, and building
            meaningful digital experiences through clean and maintainable code.
          </p>

          {/* Profile Image */}
          {profile?.image && (
            <div className="mt-8">
              <img
                src={profile.image}
                alt="Profile"
                className="h-16 w-16 rounded-full border-2 border-cyan-800 object-cover shadow-lg shadow-cyan-950/30"
              />
            </div>
          )}

          {/* Bottom Label */}
          <div className="mt-9 flex items-center gap-3">
            <div className="h-px w-12 bg-primary/70" />
            <span className="font-mono text-xs tracking-[3px] text-gray-500">
              ALWAYS BUILDING. ALWAYS LEARNING.
            </span>
          </div>
        </div>

        {/* RIGHT SIDE - STATS */}
        <div className="grid min-w-0 grid-cols-2 gap-4 sm:gap-5 md:grid-rows-2">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative flex min-h-[150px] flex-col justify-center overflow-hidden rounded-2xl border border-[#292929] bg-[#141414] px-4 py-5 transition-all duration-500 hover:-translate-y-2 hover:border-cyan-800/70 hover:bg-[#191919] sm:min-h-[180px] sm:px-6 md:min-h-0 md:px-5 md:py-4 lg:px-8"
            >
              {/* Glow */}
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-400/[0.04] blur-2xl transition-all duration-500 group-hover:bg-cyan-400/[0.12]" />

              {/* Index */}
              <span className="absolute right-5 top-5 font-mono text-xs text-gray-700 group-hover:text-cyan-700">
                0{index + 1}
              </span>

              {/* Number */}
              <h3 className="relative font-heading text-3xl font-bold text-primary transition-transform duration-300 group-hover:translate-x-1 sm:text-5xl">
                {loading ? (
                  <span className="inline-block h-10 w-16 animate-pulse rounded bg-white/10" />
                ) : (
                  stat.number
                )}
              </h3>

              {/* Label */}
              <p className="relative mt-4 font-mono text-xs leading-6 tracking-[1.5px] text-[#999999] sm:text-sm">
                {stat.label}
              </p>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>

      {/* Closing Tag */}
      <div className="relative z-10 mx-auto mt-12 max-w-[1100px] border-t border-[#292929] pt-5 text-right">
        <span className="font-mono text-xs text-gray-600">{"</about>"}</span>
      </div>

      {error && (
        <p className="relative z-10 mt-4 text-center font-mono text-xs text-gray-500">
          Profile information could not be loaded.
        </p>
      )}
    </section>
  );
};

export default About;
