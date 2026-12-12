import React, { useEffect, useState } from "react";
import api from "../lib/axios";

function AdminProfile() {
  const [image, setImage] = useState(null);
  const [hourlyReply, setHourlyReply] = useState("");
  const [totalProject, setTotalProject] = useState("");
  const [profile, setProfile] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);

  const API_URL =
    import.meta.env.VITE_API_URL|| "http://localhost:5000/api/profile";
  // ===================
  async function handleProfileSumbit(e) {
    e.preventDefault();

    try {

      ggg
      const formData = new FormData();

      if (image) {
        formData.append("image", image);
      }

      formData.append("hourlyReply", hourlyReply);
      formData.append("totalProject", totalProject);

      if (editId) {
        const response = await api.patch(
          `${"/api/profile"}/${editId}`,
          formData,
        );
      } else {
        const res = await api.post("/api/profile", formData);
      }

      await featchProfile();
      resetProfileForm();
    } catch (err) {
      console.log("post err", err);
    }
  }

  // ======================================
  // handle edit profile
  function handleEditeProfile(P) {
    setEditId(P._id);
    setHourlyReply(P.hourlyReply);
    setTotalProject(P.totalProject);
  }

  function resetProfileForm() {
    setImage(null);
    setEditId(null);
    setHourlyReply("");
    setTotalProject("");
  }

  // ++++++++++++++++++++++++++++++++++++++++
  async function featchProfile() {
    try {
      const respose = await api.get("/api/profile");
      
      if (result.success) {
        setProfile(result.data);
        setLoading(false);
      }
    } catch (err) {
      console.log("can not get profile data", err);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  }

  // _____________________________
  async function handleDeleteProfile(id) {
    if (!window.confirm("are you want to delete profile!")) return;

    try {
      const res = await api.delete(`${"/api/profile"}/${id}`);

      if (res.data.success) {
        setProfile((prev) => prev.filter((p) => p.id !== id));
      }
    } catch (err) {
      console.log("can not dfelete profile", err);
    }
  }

  // ===========================================================================
  useEffect(() => {
    featchProfile();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] px-4 py-10 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-10 flex flex-col justify-between gap-5 border-b border-[var(--color-border)] pb-7 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 font-mono text-xs tracking-[0.3em] text-[var(--color-primary)]">
              ADMIN / DASHBOARD
            </p>

            <h1 className="font-heading text-3xl font-bold sm:text-4xl">
              Admin{" "}
              <span className="text-[var(--color-primary)]">Dashboard</span>
            </h1>

            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              Manage your portfolio profile information.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-5 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-success)] shadow-[0_0_12px_var(--color-success)]"></span>
            <span className="text-sm text-[var(--color-text-muted)]">
              Admin Workspace
            </span>
          </div>
        </div>

        {/* FORM SECTION */}
        <div className="mb-12 grid gap-8 lg:grid-cols-2">
          {/* FORM */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-6 shadow-xl sm:p-8">
            <div className="mb-8">
              <p className="mb-2 font-mono text-xs tracking-widest text-[var(--color-primary)]">
                {editId ? "UPDATE / PROFILE" : "CREATE / PROFILE"}
              </p>

              <h2 className="font-heading text-2xl font-bold">
                {editId ? "Edit Profile" : "Create Profile"}
              </h2>

              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                Add or update your professional profile details.
              </p>
            </div>

            <form onSubmit={handleProfileSumbit} className="space-y-6">
              {/* IMAGE */}
              <div>
                <label
                  htmlFor="image"
                  className="mb-3 block text-sm font-medium"
                >
                  Profile Image
                </label>

                <label
                  htmlFor="image"
                  className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[var(--color-primary)]/50 bg-black/20 px-5 py-8 transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/5"
                >
                  {image ? (
                    <img
                      src={URL.createObjectURL(image)}
                      alt="Selected profile"
                      className="mb-4 h-24 w-24 rounded-full border-2 border-[var(--color-primary)] object-cover"
                    />
                  ) : (
                    <svg
                      className="mb-3 h-10 w-10 text-[var(--color-primary)]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M4 16l4-4 4 4 4-6 4 6M4 19h16M4 5h16v14H4z"
                      />
                    </svg>
                  )}

                  <span className="text-sm font-semibold text-[var(--color-primary)]">
                    {image ? image.name : "Choose Profile Image"}
                  </span>

                  <span className="mt-2 text-xs text-[var(--color-text-dim)]">
                    PNG, JPG, WEBP
                  </span>
                </label>

                <input
                  type="file"
                  hidden
                  id="image"
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files[0])}
                />
              </div>

              {/* HOURLY REPLY */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Hourly Reply
                </label>

                <input
                  type="text"
                  placeholder="Enter hourly reply"
                  value={hourlyReply}
                  onChange={(e) => setHourlyReply(e.target.value)}
                  className="w-full rounded-xl border border-[var(--color-border)] bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary-glow)]"
                />
              </div>

              {/* TOTAL PROJECT */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Total Projects
                </label>

                <input
                  type="text"
                  placeholder="Enter total projects"
                  value={totalProject}
                  onChange={(e) => setTotalProject(e.target.value)}
                  className="w-full rounded-xl border border-[var(--color-border)] bg-black/30 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary-glow)]"
                />
              </div>

              {/* BUTTONS */}
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[var(--color-primary)] px-5 py-3 font-semibold text-black transition duration-300 hover:bg-[var(--color-primary-hover)] hover:shadow-[0_0_25px_var(--color-primary-glow)]"
                >
                  {editId ? "Update Profile" : "Create Profile"}
                </button>

                {editId && (
                  <button
                    type="button"
                    onClick={resetProfileForm}
                    className="rounded-xl border border-[var(--color-border)] px-5 py-3 text-sm text-[var(--color-text-muted)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* RIGHT SIDE INFO */}
          <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-8">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--color-primary-glow)] blur-[90px]"></div>

            <div className="relative">
              <p className="mb-4 font-mono text-xs tracking-widest text-[var(--color-primary)]">
                PROFILE MANAGEMENT
              </p>

              <h2 className="max-w-md font-heading text-3xl font-bold leading-tight sm:text-4xl">
                Manage your professional identity.
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-[var(--color-text-muted)]">
                Keep your portfolio information updated. Manage your profile
                image, response time and completed projects from one place.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-[var(--color-border)] bg-black/20 p-5">
                  <p className="text-3xl font-bold text-[var(--color-primary)]">
                    {profile.length}
                  </p>
                  <p className="mt-2 text-xs text-[var(--color-text-muted)]">
                    Total Profiles
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--color-border)] bg-black/20 p-5">
                  <p className="text-3xl font-bold text-[var(--color-success)]">
                    {loading ? "..." : "Active"}
                  </p>
                  <p className="mt-2 text-xs text-[var(--color-text-muted)]">
                    Dashboard Status
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PROFILE LIST */}
        <div>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="mb-2 font-mono text-xs tracking-widest text-[var(--color-primary)]">
                DATABASE / RECORDS
              </p>

              <h2 className="font-heading text-2xl font-bold sm:text-3xl">
                Saved Profiles
              </h2>
            </div>

            <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-4 py-2 text-xs text-[var(--color-text-muted)]">
              {profile.length} Records
            </span>
          </div>

          {loading ? (
            <div className="flex min-h-48 items-center justify-center">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-[var(--color-primary)] border-t-transparent"></div>
            </div>
          ) : profile.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--color-border)] py-16 text-center">
              <h3 className="text-lg font-semibold">No Profiles Found</h3>

              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                Create your first profile using the form above.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {profile.map((p) => (
                <div
                  key={p.id || p._id}
                  className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)] hover:shadow-[0_10px_35px_var(--color-primary-glow)]"
                >
                  <div className="mb-5 flex items-center gap-4">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[var(--color-primary)] p-0.5">
                      <img
                        src={p.image}
                        alt="Profile"
                        className="h-full w-full rounded-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-semibold">Profile Information</h3>

                      <p className="mt-1 text-xs text-[var(--color-text-dim)]">
                        ID: {p._id?.slice(-8)}
                      </p>
                    </div>
                  </div>

                  <div className="mb-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-black/30 p-3">
                      <p className="mb-1 text-xs text-[var(--color-text-dim)]">
                        Hourly Reply
                      </p>

                      <p className="break-words text-sm font-medium text-[var(--color-primary)]">
                        {p.hourlyReply}
                      </p>
                    </div>

                    <div className="rounded-xl bg-black/30 p-3">
                      <p className="mb-1 text-xs text-[var(--color-text-dim)]">
                        Total Projects
                      </p>

                      <p className="text-lg font-bold">{p.totalProject}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 border-t border-[var(--color-border)] pt-4">
                    <button
                      onClick={() => handleEditeProfile(p)}
                      className="flex-1 rounded-lg border border-[var(--color-primary)]/40 py-2.5 text-sm font-medium text-[var(--color-primary)] transition hover:bg-[var(--color-primary)] hover:text-black"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDeleteProfile(p.id || p._id)}
                      className="flex-1 rounded-lg border border-red-500/30 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500 hover:text-white"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminProfile;
