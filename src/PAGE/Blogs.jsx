import { useEffect, useState } from "react";
import api from "../lib/axios";

import { ArrowUpRight, ExternalLink, X, CalendarDays } from "lucide-react";

const Blogs = () => {
  const [activeBlog, setActiveBlog] = useState(null);
  const [blogs, setBlogs] = useState([]);

  const API = "http://localhost:5000/api/blogs";

  async function getAllBlogs() {
    try {
      const response = await api.get(API);
      const result = response.data;

      setBlogs(result);
      console.log(result, "blogs");
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getAllBlogs();
  }, []);

  const openBlog = (id) => {
    setActiveBlog(id);
  };

  const closeBlog = () => {
    setActiveBlog(null);
  };

  return (
    <section
      id="blogs"
      className="relative overflow-hidden bg-main px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="relative z-10 mx-auto max-w-[1100px]">
        {/* Section Label */}
        <div className="mb-8 inline-flex rounded-full border border-cyan-900/70 bg-cyan-950/40 px-7 py-4">
          <span className="font-mono text-base text-gray-400">{"<blogs>"}</span>
        </div>

        {/* Heading */}
        <h2 className="font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          Thoughts &
          <br />
          <span className="text-primary">Knowledge.</span>
        </h2>

        <p className="mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">
          Tutorials, development experiences and things I've learned along my
          web development journey.
        </p>

        {/* Blog Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {blogs.map((blog) => {
            const isOpen = activeBlog === blog._id;

            return (
              <article
                key={blog._id}
                className={`relative min-w-0 rounded-2xl border bg-[#141414] p-6 transition-all duration-300 sm:p-8 ${
                  isOpen
                    ? "border-primary shadow-[0_8px_30px_var(--color-primary-glow)] md:col-span-2"
                    : "border-[#292929] hover:border-primary"
                }`}
              >
                {/* Close Button */}
                {isOpen && (
                  <button
                    onClick={closeBlog}
                    aria-label="Close blog"
                    className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#444444] text-gray-400 transition-all hover:border-primary hover:bg-primary hover:text-black"
                  >
                    <X size={18} />
                  </button>
                )}

                {/* Category and Date */}
                <div className="flex flex-wrap items-center gap-3 pr-10 font-mono text-xs text-gray-500">
                  <span className="rounded-full border border-[#333333] px-3 py-1.5 text-primary">
                    Article
                  </span>

                  <span className="flex items-center gap-2">
                    <CalendarDays size={13} />

                    {blog.date || blog.dtae
                      ? new Date(blog.date || blog.dtae).toLocaleDateString()
                      : blog.createdAt
                        ? new Date(blog.createdAt).toLocaleDateString()
                        : ""}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-6 max-w-2xl break-words font-heading text-xl font-bold text-white sm:text-2xl">
                  {blog.title}
                </h3>

                {/* Description */}
                <p
                  className={`mt-4 whitespace-pre-line break-words text-sm leading-8 text-[#999999] sm:text-base ${
                    isOpen ? "" : "line-clamp-3"
                  }`}
                >
                  {isOpen ? blog.discription : blog.shortDescription}
                </p>

                {/* Read More / Read Less */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <button
                    onClick={() => (isOpen ? closeBlog() : openBlog(blog._id))}
                    className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-primary transition-colors hover:text-white"
                  >
                    {isOpen ? "Read Less" : "Read More"}

                    <ArrowUpRight
                      size={17}
                      className={`transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Article Link */}
                  {blog.link && (
                    <a
                      href={blog.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#333333] px-3 py-2 text-xs text-gray-400 transition hover:border-primary hover:text-primary"
                    >
                      Visit Article
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Closing Label */}
        <div className="mt-10 font-mono text-base text-gray-500">
          {"</blogs>"}
        </div>
      </div>
    </section>
  );
};

export default Blogs;
