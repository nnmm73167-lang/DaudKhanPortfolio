import React, { useEffect, useRef, useState } from "react";
import api from "../lib/axios";

const AdminProject = () => {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setdiscription] = useState("");
  const [link, setlink] = useState("");
  const [image, setImage] = useState("");
  const [editId, setEditId] = useState("");
  const fileRef = useRef(null);
  async function FetchProject() {
    const res = await api.get("/api/projects");
    const list = Array.isArray(res) ? res : (res?.data ?? res?.data?.data);
    setProjects(Array.isArray(list) ? list : []);
  }
  useEffect(() => {
    FetchProject();
  }, []);
  function resetForm() {
    setTitle("");
    setdiscription("");
    setlink("");
    setImage(null);
    setEditId("");
    if (fileRef.current) fileRef.current.value = "";
  }
  async function HandleProject(e) {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", title);
      if (image) {
        formData.append("image", image);
      }
      formData.append("description", description);
      formData.append("link", link);
      if (editId) {
        const response = await api.patch(
          `${"/api/projects"}/${editId}`,
          formData,
        );
        resetForm();
        FetchProject();
      } else {
        const res = await api.post("/api/projects", formData);
        resetForm();
        FetchProject();
      }
    } catch (err) {
      console.log(err);
    }
  }
  function handleEditProfile(p) {
    setEditId(p.id || p._id);
    setImage(null);
    setdiscription(p.description);
    setTitle(p.title);
    setlink(p.link);
  }
  async function handleDeleteProfile(p) {
    const res = await api.delete(`${"/api/projects"}/${p.id || p._id}`);
    FetchProject();
  }

  const inputClass =
    "w-full rounded-lg border border-white/10 bg-[var(--color-bg)] px-4 py-3 text-[var(--color-text)] placeholder:text-[var(--color-text-dim)] outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary-glow)]";
  const labelClass =
    "mb-1.5 block text-sm font-medium text-[var(--color-text-muted)]";

  return (
    <div className="min-h-screen bg-[var(--color-bg)] px-4 py-10 font-[var(--font-body)] text-[var(--color-text)]">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold md:text-4xl">
            Manage <span className="text-[var(--color-primary)]">Projects</span>
          </h1>
          <p className="mt-1 text-[var(--color-text-muted)]">
            Add, edit or remove the projects shown on your portfolio.
          </p>
        </div>

        {/* Form card */}
        <div className="mb-12 overflow-hidden rounded-xl border border-white/10 bg-[var(--color-bg-elevated)] shadow-[0_0_40px_var(--color-primary-glow)]">
          {/* Window title bar */}
          <div className="flex items-center gap-2 border-b border-white/10 bg-[var(--color-bg-header)] px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[var(--color-dot-red)]" />
            <span className="h-3 w-3 rounded-full bg-[var(--color-dot-yellow)]" />
            <span className="h-3 w-3 rounded-full bg-[var(--color-dot-green)]" />
            <span className="ml-3 font-[var(--font-mono)] text-sm text-[var(--color-text-dim)]">
              {editId ? "edit-project.jsx" : "new-project.jsx"}
            </span>
          </div>

          <form onSubmit={HandleProject} className="space-y-5 p-6">
            <div>
              <label className={labelClass}>Project Title</label>
              <input
                type="text"
                placeholder="e.g. Portfolio Website"
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Description</label>
              <textarea
                rows={4}
                placeholder="Write a short description of the project"
                onChange={(e) => setdiscription(e.target.value)}
                value={description}
                className={`${inputClass} resize-none`}
              />
            </div>

            <div>
              <label className={labelClass}>Project Link</label>
              <input
                type="text"
                placeholder="https://example.com"
                onChange={(e) => setlink(e.target.value)}
                value={link}
                className={`${inputClass} font-[var(--font-mono)] text-sm`}
              />
            </div>

            <div>
              <label className={labelClass}>Project Image</label>
              <input
                type="file"
                onChange={(e) => setImage(e.target.files[0])}
                ref={fileRef}
                accept="image/*"
                className="w-full cursor-pointer rounded-lg border border-dashed border-white/15 bg-[var(--color-bg)] p-3 text-sm text-[var(--color-text-muted)] file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-[var(--color-primary)] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-black hover:border-[var(--color-primary)] hover:file:bg-[var(--color-primary-hover)]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-[var(--color-primary)] px-6 py-3 font-semibold text-black transition hover:bg-[var(--color-primary-hover)] active:scale-[0.98] sm:w-auto"
            >
              {editId ? "Update Project" : "Add Project"}
            </button>
          </form>
        </div>

        {/* Projects list */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">All Projects</h2>
          <span className="rounded-full bg-[var(--color-primary-glow)] px-3 py-1 font-[var(--font-mono)] text-sm text-[var(--color-primary)]">
            {projects.length} total
          </span>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/10 py-16 text-center text-[var(--color-text-dim)]">
            No projects yet. Add your first one above.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <div
                key={p.id || p._id}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[var(--color-bg-elevated)] transition hover:-translate-y-1 hover:border-[var(--color-primary)]"
              >
                {p.image && (
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-44 w-full object-cover"
                  />
                )}

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-semibold text-[var(--color-text)]">
                    {p.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm text-[var(--color-text-muted)]">
                    {p.description}
                  </p>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 truncate font-[var(--font-mono)] text-sm text-[var(--color-code-tag)] hover:underline"
                  >
                    {p.link}
                  </a>

                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={() => handleEditProfile(p)}
                      className="flex-1 rounded-lg border border-[var(--color-primary)] px-4 py-2 text-sm font-medium text-[var(--color-primary)] transition hover:bg-[var(--color-primary)] hover:text-black"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteProfile(p)}
                      className="flex-1 rounded-lg border border-[var(--color-dot-red)] px-4 py-2 text-sm font-medium text-[var(--color-dot-red)] transition hover:bg-[var(--color-dot-red)] hover:text-white"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProject;
