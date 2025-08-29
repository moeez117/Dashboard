// Blogs.jsx
import React, { useMemo, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";

/* -------- Demo data -------- */
const SEED = [
  {
    id: "b-1",
    title: "Informative data",
    author: "Charles babage",
    category: "Technology",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop",
    content:
      "Unlock the potential of real-time analytics to supercharge decision-making.",
  },
  {
    id: "b-2",
    title: "Website Development",
    author: "Muhammad Shakeel",
    category: "Technology",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop",
    content:
      "Build modern, fast, and maintainable web apps with today’s best practices.",
  },
];

/* -------- Small UI helper -------- */
const Card = ({ children, className = "" }) => (
  <div
    className={[
      "rounded-2xl border border-blue-200 bg-white shadow-sm",
      "hover:shadow-lg hover:shadow-blue-100 transition",
      className,
    ].join(" ")}
  >
    {children}
  </div>
);

export default function Blogs() {
  const [blogs, setBlogs] = useState(SEED);

  // modal form state
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("add"); // 'add' | 'edit'
  const [draft, setDraft] = useState({
    id: "",
    title: "",
    author: "",
    category: "Technology",
    image: "",
    content: "",
  });

  const total = useMemo(() => blogs.length, [blogs]);

  const openAdd = () => {
    setMode("add");
    setDraft({ id: "", title: "", author: "", category: "Technology", image: "", content: "" });
    setOpen(true);
  };

  const openEdit = (b) => {
    setMode("edit");
    setDraft({
      id: b.id,
      title: b.title,
      author: b.author,
      category: b.category || "Technology",
      image: b.image || "",
      content: b.content || "",
    });
    setOpen(true);
  };

  const handleFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f); // preview only
    setDraft((d) => ({ ...d, image: url }));
  };

  const save = () => {
    if (!draft.title.trim()) return alert("Please enter a title");
    if (!draft.author.trim()) return alert("Please enter an author");
    if (mode === "add") setBlogs((p) => [{ ...draft, id: `b-${Date.now()}` }, ...p]);
    else setBlogs((p) => p.map((b) => (b.id === draft.id ? { ...b, ...draft } : b)));
    setOpen(false);
  };

  const del = (id) => {
    if (window.confirm("Delete this blog?")) setBlogs((p) => p.filter((b) => b.id !== id));
  };

  return (
    <div className="p-3 sm:p-6 space-y-8 sm:space-y-10">
      {/* ===== Top left: Total Blogs card with Add button under it ===== */}
      <div className="space-y-4 sm:space-y-6">
        {/* Card */}
        <div className="relative inline-block">
          <Card className="p-4 sm:p-5 w-56 sm:w-64">
            <div className="text-sm text-gray-600 flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-blue-50 text-blue-600 border border-blue-200">
                📄
              </span>
              <span className="font-medium">Total Blogs</span>
            </div>
            <div className="mt-1 sm:mt-2 text-3xl sm:text-4xl font-semibold text-blue-700">
              {total}
            </div>
          </Card>
          <div className="pointer-events-none absolute -bottom-4 left-4 sm:left-6 h-12 sm:h-16 w-28 sm:w-40 rounded-full bg-blue-300/20 blur-xl" />
        </div>

        {/* Button + stripes (hidden stripes on very small screens for fit) */}
        <div className="relative w-fit">
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-md bg-yellow-400 px-5 sm:px-6 py-2.5 sm:py-3 font-semibold text-blue-900 shadow hover:bg-black hover:text-white transition"
            aria-label="Add Blog"
          >
            <Plus size={18} />
            Add Blog
          </button>

          {/* angled stripes: show from sm and up */}
          <span className="hidden sm:block pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 h-7 w-1.5 rotate-12 bg-yellow-400" />
          <span className="hidden sm:block pointer-events-none absolute left-full top-1/2 ml-6 -translate-y-1/2 h-7 w-1.5 rotate-12 bg-yellow-300" />
        </div>
      </div>

      {/* Heading centered */}
      <h2 className="text-2xl md:text-4xl font-semibold text-blue-700 text-center">
        Blog administration section
      </h2>

      {/* Cards grid: 1 col on phones, 2 cols on sm+ (easy to change to xl:grid-cols-3 later) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
        {blogs.map((b) => (
          <Card key={b.id} className="overflow-hidden">
            <img
              src={b.image}
              alt={b.title}
              className="h-40 sm:h-56 lg:h-64 w-full object-cover"
              loading="lazy"
            />
            <div className="p-4 sm:p-5">
              <div className="text-xl sm:text-2xl font-semibold text-blue-700 line-clamp-2">
                {b.title}
              </div>
              <p className="mt-1 text-gray-500 text-sm sm:text-base">De {b.author}</p>

              {/* Buttons: stacked full-width on phones; side-by-side from sm+ */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => openEdit(b)}
                  className="w-full rounded-md bg-blue-600 px-4 py-2.5 text-white font-medium transition hover:bg-black"
                  title="Update"
                >
                  Update
                </button>
                <button
                  onClick={() => del(b.id)}
                  className="w-full rounded-md bg-rose-600 px-4 py-2.5 text-white font-medium transition hover:bg-black"
                  title="Delete"
                >
                  Delete
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* ===== Modal / Form (mobile-first) ===== */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-lg rounded-2xl border border-blue-300/70 bg-white p-4 sm:p-5 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-semibold text-blue-700">
                {mode === "add" ? "Add a New Blog" : "Update Blog"}
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="rounded p-1 text-rose-500 hover:bg-rose-50"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Title"
                value={draft.title}
                onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                className="w-full rounded-md border border-blue-400 px-3 py-2 text-blue-700 placeholder:text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <input
                type="text"
                placeholder="Author"
                value={draft.author}
                onChange={(e) => setDraft((d) => ({ ...d, author: e.target.value }))}
                className="w-full rounded-md border border-blue-400 px-3 py-2 text-blue-700 placeholder:text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <select
                value={draft.category}
                onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value }))}
                className="w-full rounded-md border border-blue-400 px-3 py-2 text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                <option>Technology</option>
                <option>Design</option>
                <option>Business</option>
              </select>
              <input
                type="file"
                accept="image/*"
                onChange={handleFile}
                className="w-full rounded-md border border-blue-400 px-3 py-2 text-blue-700 file:mr-3 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-1 file:text-blue-700"
              />
              <textarea
                rows={6}
                placeholder="Content"
                value={draft.content}
                onChange={(e) => setDraft((d) => ({ ...d, content: e.target.value }))}
                className="w-full rounded-md border border-blue-400 px-3 py-2 text-blue-700 placeholder:text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              {draft.image && (
                <img
                  src={draft.image}
                  alt="Preview"
                  className="h-40 w-full rounded-md object-cover"
                />
              )}
            </div>

            {/* Buttons: stacked on phones, side-by-side on sm+ */}
            <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => setOpen(false)}
                className="w-full rounded-md bg-rose-600 px-4 py-2.5 text-white font-medium transition hover:bg-black"
              >
                Cancel
              </button>
              <button
                onClick={save}
                className="w-full rounded-md bg-blue-600 px-4 py-2.5 text-white font-medium transition hover:bg-black"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
