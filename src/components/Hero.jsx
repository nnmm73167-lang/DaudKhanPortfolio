import { Key } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../lib/axios";

function Hero() {
  // const API = "http://localhost:5000/api/profile";
  const [profile, setProfile] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchProfileData = async () => {
    try {
      const response = await api.get("/api/profile");
      // const result = await response.json();
      // if (result.success) {
      setProfile(response.data.data);
      // console.log(response.data)

      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchProfileData();
  }, []);
  return (
    <section
      id="home"
      className="relative  overflow-hidden bg-main px-5 sm:px-8 lg:px-12"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute right-[10%] top-10 h-[400px] w-[400px] rounded-full bg-[var(--color-primary)] opacity-[0.12] blur-[130px]" />

      {/* Main Container */}
      {profile.map((e) => (
        <div
          className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-14 py-10 md:grid-cols-[1fr_3fr] md:gap-8 lg:grid-cols-2 lg:gap-14"
          key={e.id || e._id}
        >
          {/* LEFT SIDE */}
          <div className="relative z-10 min-w-0">
            {/* Profile */}

            <div className="relative mb-8 h-28 w-28 overflow-hidden rounded-full border-2 border-primary p-1 shadow-[0_0_30px_var(--color-primary-glow)] sm:h-32 sm:w-32">
              <img
                src={e.image}
                alt="Profile"
                className="h-full w-full rounded-full object-cover object-top transition-transform duration-300 hover:scale-105"
              />
            </div>

            {/* Availability */}
            <div className="mb-8 flex items-center gap-3">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-success shadow-[0_0_12px_var(--color-success)]" />

              <p className="font-mono text-xs text-success sm:text-sm">
                Available for freelance worldwide
              </p>
            </div>

            {/* Heading */}
            <h1 className="font-heading text-5xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[72px]">
              Turning ideas
              <br />
              into{" "}
              <span className="text-primary">
                pixel-
                <br />
                perfect
              </span>
              <br />
              websites.
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
              Full Stack Developer crafting modern web experiences with clean
              code, creative ideas and powerful technologies.
            </p>
          </div>

          {/* RIGHT SIDE - CODE CARD */}
          <div className="relative z-10 min-w-0 w-full md:max-w-full">
            <div className="overflow-hidden rounded-xl border border-[#292929] bg-[#101010] shadow-2xl">
              {/* Editor Header */}
              <div className="flex h-12 items-center gap-2 border-b border-[#292929] bg-[#161616] px-4 sm:h-14">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />

                <span className="ml-3 truncate font-mono text-xs text-gray-400 sm:text-sm">
                  developer.html
                </span>
              </div>

              {/* Code Content */}
              <div className="overflow-x-auto p-4 font-mono text-xs leading-[2.3] sm:p-6 sm:text-sm lg:p-7">
                {/* Comment */}
                <p className="mb-2 whitespace-nowrap italic text-gray-500">
                  {"<!-- Profile Info -->"}
                </p>

                {/* Developer */}
                <p className="whitespace-nowrap text-cyan-400">
                  {"<developer"}
                </p>

                <div className="pl-4">
                  <p className="whitespace-nowrap">
                    <span className="text-primary">name=</span>
                    <span className="text-white">"Daud Khan"</span>
                  </p>

                  <p className="whitespace-nowrap">
                    <span className="text-primary">role=</span>
                    <span className="text-white">"Full Stack Developer"</span>
                  </p>

                  <p className="whitespace-nowrap">
                    <span className="text-primary">location=</span>
                    <span className="text-white">"India / Uttar Pradesh"</span>
                  </p>
                </div>

                <p className="text-cyan-400">{"/>"}</p>

                <br />

                {/* Skills */}
                <p className="text-cyan-400">{"<skills>"}</p>

                <div className="pl-4">
                  <p className="whitespace-nowrap">
                    <span className="text-cyan-400">{"<tech>"}</span>
                    <span className="text-white">HTML5, CSS3, React.js,</span>
                  </p>

                  <p className="whitespace-nowrap text-white">
                    Node.js, Express.js, MongoDB
                  </p>

                  <p className="text-cyan-400">{"</tech>"}</p>

                  <p className="whitespace-nowrap">
                    <span className="text-cyan-400">{"<focus>"}</span>
                    <span className="text-white">
                      Responsive UI / Full-Stack
                    </span>
                  </p>

                  <p className="text-cyan-400">{"</focus>"}</p>
                </div>

                <p className="text-cyan-400">{"</skills>"}</p>
              </div>

              {/* Editor Footer */}
              <div className="flex items-center justify-between border-t border-[#292929] bg-[#161616] px-4 py-2 font-mono text-[10px] text-gray-500 sm:text-xs">
                <span>HTML · UTF-8</span>

                <span className="text-success">● Online</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Hero;
