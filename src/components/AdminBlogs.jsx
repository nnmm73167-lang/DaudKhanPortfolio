import React, { useEffect, useState } from "react";
import api from "../lib/axios";

import {
  Plus,
  FileText,
  CalendarDays,
  ExternalLink,
  Trash2,
  PenLine,
  BookOpen,
  ArrowUpRight,
  Link as LinkIcon,
  LayoutDashboard,
  Sparkles,
  FilePlus2,
} from "lucide-react";

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [discription, setDiscription] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [link, setLink] = useState("");
  const [error, setError] = useState([]);
  const [blogId,setBlogId] = useState("")

  const API = "http://localhost:5000/api/blogs";

  async function FetchBlogs() {
    try {
      const response = await api.get("/api/blogs");
      const result = await response.data;

      console.log("admin Blog", result);

      if (result) {
        setBlogs(result);
      }
    } catch (err) {
      console.log("err", err);
    }
  }

  useEffect(() => {
    FetchBlogs();
  }, []);

  async function handleDelteProfile(p) {
    const id = p.id || p._id;

    if (!window.confirm("Are you want to delete this blogs")) return;

    try {
      const respone = await api.delete(`${"/api/blogs"}/${id}`);

      if (respone.data.success) {
        setBlogs((p) => p.filter((e) => e._id !== id));
      }
      FetchBlogs()
    } catch (err) {
      console.log(err);
    }
  }

  async function handleSumbitBlogs(e) {
    e.preventDefault();

    try {
      const creatBlog = await api.post("/api/blogs", {
        title: title,
        discription: discription,
        shortDescription: shortDescription,
        link: link,
      });

      if (!creatBlog) {
        setError("cant not creat blog");
        console.log(error);
      }

      clearEnput();
      FetchBlogs();
    } catch (err) {
      console.log(err);
    }
  }

  async function clearEnput() {
    setTitle("");
    setLink("");
    setShortDescription("");
    setDiscription("");
  }

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-6 text-white sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <header className="mb-10 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#f2c23c]">
              <LayoutDashboard size={15} />
              Dashboard / Blogs
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Blog <span className="text-[#f2c23c]">Studio.</span>
            </h1>

            <p className="mt-3 text-sm text-gray-500">
              Create, publish and manage your articles from one place.
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111111] p-4 sm:min-w-[190px]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f2c23c]/10 text-[#f2c23c]">
              <FileText size={23} />
            </div>

            <div>
              <p className="text-2xl font-bold">{blogs.length}</p>
              <p className="text-xs text-gray-500">Total Articles</p>
            </div>
          </div>
        </header>

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-start gap-8 xl:grid-cols-[1fr_390px]">
          {/* Blog Section */}
          <section className="min-w-0">
            {/* Section Heading */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <BookOpen size={19} className="text-[#f2c23c]" />
                  <h2 className="text-xl font-bold">Your Articles</h2>
                </div>

                <p className="mt-1 text-xs text-gray-500">
                  All your created blog posts
                </p>
              </div>

              <span className="rounded-lg border border-white/10 bg-[#111111] px-3 py-2 text-xs text-gray-400">
                {blogs.length} Posts
              </span>
            </div>

            {/* Empty State */}
            {blogs.length === 0 ? (
              <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#111111] p-8 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#f2c23c]/20 bg-[#f2c23c]/10 text-[#f2c23c]">
                  <FilePlus2 size={30} />
                </div>

                <h3 className="text-lg font-bold">No articles yet</h3>

                <p className="mt-2 max-w-xs text-sm leading-6 text-gray-500">
                  Start creating your first blog article using the form.
                </p>
              </div>
            ) : (
              /* Blog Cards */
              <div className="grid grid-cols-1 gap-5 2xl:grid-cols-2">
                {blogs.map((p) => (
                  <article
                    key={p._id}
                    className="group min-w-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111111] transition-all duration-300 hover:-translate-y-1 hover:border-[#f2c23c]/30 hover:shadow-[0_15px_45px_rgba(0,0,0,0.3)]"
                  >
                    {/* Card Header */}
                    <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f2c23c]/10 text-[#f2c23c]">
                          <FileText size={16} />
                        </div>

                        <span className="text-xs font-semibold tracking-wide text-gray-400">
                          Blog Article
                        </span>
                      </div>

                      <Sparkles
                        size={16}
                        className="text-[#f2c23c]/50 transition group-hover:text-[#f2c23c]"
                      />
                    </div>

                    {/* Card Body */}
                    <div className="p-5">
                      <h3 className="mb-3 break-words text-xl font-bold leading-snug transition group-hover:text-[#f2c23c]">
                        {p.title}
                      </h3>

                      <p className="mb-3 break-words text-sm font-medium leading-6 text-gray-400">
                        {p.shortDescription}
                      </p>

                      <p className="whitespace-pre-wrap break-words text-sm leading-7 text-gray-500">
                        {p.discription}
                      </p>

                      {/* Date */}
                      <div className="mt-5 flex items-center gap-2 text-xs text-gray-500">
                        <CalendarDays size={15} className="text-[#f2c23c]" />

                        {p.dtae
                          ? new Date(p.dtae).toLocaleDateString()
                          : "Date unavailable"}
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="space-y-4 border-t border-white/[0.06] bg-[#0d0d0d] p-5">
                      {/* Full URL */}
                      <div>
                        <p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500">
                          <LinkIcon size={13} />
                          Article URL
                        </p>

                        <a
                          href={p.link}
                          target="_blank"
                          rel="noreferrer"
                          className="flex min-w-0 items-start gap-3 rounded-xl border border-white/[0.08] bg-[#151515] p-3 text-sm text-[#f2c23c] transition hover:border-[#f2c23c]/30 hover:bg-[#f2c23c]/5"
                        >
                          <ExternalLink size={16} className="mt-0.5 shrink-0" />

                          <span className="min-w-0 break-all leading-6">
                            {p.link}
                          </span>
                        </a>
                      </div>

                      {/* Delete Button */}
                      <button
                        type="button"
                        onClick={() => handleDelteProfile(p)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-400 transition-all duration-300 hover:border-red-500 hover:bg-red-500 hover:text-white active:scale-[0.98]"
                      >
                        <Trash2 size={17} />
                        Delete Article
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Create Blog Form */}
          <aside className="min-w-0 xl:sticky xl:top-6">
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111111] shadow-2xl">
              {/* Form Header */}
              <div className="relative overflow-hidden border-b border-white/[0.08] bg-[#151515] p-6">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#f2c23c]/10 blur-3xl" />

                <div className="relative">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#f2c23c]/20 bg-[#f2c23c]/10 text-[#f2c23c]">
                    <PenLine size={23} />
                  </div>

                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f2c23c]">
                    Content Creator
                  </p>

                  <h2 className="text-2xl font-bold">Create Article</h2>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    Write something valuable and share your knowledge.
                  </p>
                </div>
              </div>

              {/* Form */}
              <form
                onSubmit={handleSumbitBlogs}
                className="space-y-5 p-5 sm:p-6"
              >
                {/* Title */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-gray-400">
                    Blog Title
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your blog title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#f2c23c]/60 focus:ring-2 focus:ring-[#f2c23c]/10"
                  />
                </div>

                {/* Short Description */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-gray-400">
                    Short Description
                  </label>

                  <input
                    type="text"
                    placeholder="Write a short introduction..."
                    value={shortDescription}
                    onChange={(e) => setShortDescription(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#f2c23c]/60 focus:ring-2 focus:ring-[#f2c23c]/10"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-gray-400">
                    Full Description
                  </label>

                  <textarea
                    rows={6}
                    placeholder="Write your complete blog content..."
                    value={discription}
                    onChange={(e) => setDiscription(e.target.value)}
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#090909] px-4 py-3.5 text-sm leading-6 text-white outline-none transition placeholder:text-gray-600 focus:border-[#f2c23c]/60 focus:ring-2 focus:ring-[#f2c23c]/10"
                  />
                </div>

                {/* Link */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-gray-400">
                    Article Link
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#090909] px-4 transition focus-within:border-[#f2c23c]/60 focus-within:ring-2 focus-within:ring-[#f2c23c]/10">
                    <LinkIcon size={17} className="shrink-0 text-[#f2c23c]" />

                    <input
                      type="url"
                      placeholder="https://example.com"
                      value={link}
                      onChange={(e) => setLink(e.target.value)}
                      className="w-full min-w-0 bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-gray-600"
                    />
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#f2c23c] px-5 py-4 text-sm font-bold text-black transition-all duration-300 hover:bg-[#ffd25a] hover:shadow-[0_5px_25px_rgba(242,194,60,0.2)] active:scale-[0.98]"
                >
                  <Plus size={19} />
                  Publish Article
                  <ArrowUpRight size={17} />
                </button>
              </form>
            </div>

            {/* Tip Card */}
            <div className="mt-5 flex gap-3 rounded-xl border border-[#f2c23c]/10 bg-[#f2c23c]/[0.04] p-4">
              <Sparkles size={18} className="mt-0.5 shrink-0 text-[#f2c23c]" />

              <div>
                <h4 className="text-sm font-semibold text-gray-300">
                  Writing Tip
                </h4>

                <p className="mt-1 text-xs leading-5 text-gray-500">
                  Use a clear title and meaningful description to make your
                  articles more engaging.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default AdminBlogs;
