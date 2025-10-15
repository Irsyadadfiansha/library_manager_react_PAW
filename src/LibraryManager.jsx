import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./index.css";

export default function LibraryManager() {
  const STORAGE_KEY = "library_books_v1";

  const sampleBooks = [
    {
      id: "b100",
      title: "Clean Code",
      author: "Robert C. Martin",
      year: 2008,
      isbn: "9780132350884",
      status: "available",
    },
    {
      id: "b200",
      title: "Introduction to Algorithms",
      author: "Cormen, Leiserson, Rivest, Stein",
      year: 2009,
      isbn: "9780262033848",
      status: "borrowed",
    },
  ];

  const [books, setBooks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.error("Failed to read localStorage:", e);
    }
    return sampleBooks;
  });

  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("title");
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [notification, setNotification] = useState(null);
  const [page, setPage] = useState("home"); // halaman aktif

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    if (!notification) return;
    const t = setTimeout(() => setNotification(null), 2500);
    return () => clearTimeout(t);
  }, [notification]);

  function uid(prefix = "b") {
    return prefix + Math.random().toString(36).slice(2, 9);
  }

  function addBook(payload) {
    const newBook = { id: uid(), ...payload };
    setBooks((s) => [newBook, ...s]);
    setNotification("📚 Buku berhasil ditambahkan!");
  }

  function updateBook(id, payload) {
    setBooks((s) => s.map((b) => (b.id === id ? { ...b, ...payload } : b)));
    setNotification("✏️ Perubahan buku disimpan.");
  }

  function removeBook(id) {
    if (!confirm("Hapus buku ini?")) return;
    setBooks((s) => s.filter((b) => b.id !== id));
    setNotification("🗑️ Buku dihapus.");
  }

  const filtered = books
    .filter((b) => {
      const q = query.toLowerCase().trim();
      return (
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        (b.isbn || "").toString().toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "author") return a.author.localeCompare(b.author);
      if (sortBy === "year") return (b.year || 0) - (a.year || 0);
      return 0;
    });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 font-sans">
      {/* -------------------- NAVBAR -------------------- */}
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-sky-700">
            📚 Perpustakaan Cendikia
          </h1>
          <div className="flex gap-5 text-slate-600 font-medium">
            <button
              onClick={() => setPage("home")}
              className={`hover:text-sky-600 transition ${
                page === "home" && "text-sky-700 font-semibold"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setPage("library")}
              className={`hover:text-sky-600 transition ${
                page === "library" && "text-sky-700 font-semibold"
              }`}
            >
              Koleksi Buku
            </button>
            <button
              onClick={() => setPage("about")}
              className={`hover:text-sky-600 transition ${
                page === "about" && "text-sky-700 font-semibold"
              }`}
            >
              About Us
            </button>
          </div>
        </div>
      </nav>

      <motion.div
        className="max-w-6xl mx-auto p-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* -------------------- HALAMAN HOME -------------------- */}
        {page === "home" && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-8"
          >
            <h2 className="text-3xl font-semibold text-slate-800 mb-3">
              Selamat Datang di Perpustakaan Digital Cendikia
            </h2>
            <h2 className="text-slate-600 max-w-2xl mx-auto mb-6">IRSYAD ADFIANSHA HIDAYAT (1237050042)</h2>
            <p className="text-slate-600 max-w-2xl mx-auto mb-6">
              Temukan ratusan koleksi buku berkualitas yang dapat membantu Anda
              memperluas wawasan dan pengetahuan. Semua buku dapat dikelola,
              dipinjam, dan diperbarui secara mudah melalui sistem ini.
            </p>

            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1000&q=80"
              alt="Perpustakaan"
              className="mx-auto rounded-2xl shadow-md mb-10 w-full max-w-3xl"
            />

            <button
              onClick={() => setPage("library")}
              className="px-6 py-3 bg-sky-600 text-white rounded-lg shadow hover:bg-sky-700 transition"
            >
              Jelajahi Koleksi Buku
            </button>
          </motion.section>
        )}

        {/* -------------------- HALAMAN KOLEKSI BUKU -------------------- */}
        {page === "library" && (
          <>
            <header className="flex flex-col md:flex-row items-center justify-between mb-6 mt-4">
              <div className="text-center md:text-left">
                <h1 className="text-3xl font-semibold text-slate-800 mb-1">
                  📖 Manajemen Buku Perpustakaan
                </h1>
    
              </div>

              <div className="flex items-center gap-3 mt-4 md:mt-0">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari judul, penulis, atau ISBN..."
                  className="px-4 py-2 border rounded-lg shadow-sm w-72 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition"
                />

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-sky-500 transition"
                >
                  <option value="title">Judul</option>
                  <option value="author">Penulis</option>
                  <option value="year">Tahun</option>
                </select>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setEditing(null);
                    setShowForm(true);
                  }}
                  className="px-5 py-2 bg-sky-600 text-white rounded-lg shadow hover:bg-sky-700 transition"
                >
                  + Tambah Buku
                </motion.button>
              </div>
            </header>

            <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <section className="md:col-span-2">
                <div className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition">
                  <h2 className="text-lg font-medium mb-3 text-slate-700">
                    Daftar Buku ({filtered.length})
                  </h2>

                  <AnimatePresence>
                    {filtered.length === 0 ? (
                      <motion.div
                        className="text-center py-12 text-slate-400"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        Tidak ada buku yang cocok.
                      </motion.div>
                    ) : (
                      <ul className="space-y-3">
                        {filtered.map((book) => (
                          <motion.li
                            key={book.id}
                            className="flex items-center justify-between p-4 border rounded-lg shadow-sm hover:shadow-md transition bg-slate-50/50"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            layout
                          >
                            <div>
                              <div className="font-semibold text-slate-800">
                                {book.title}
                              </div>
                              <div className="text-sm text-slate-600">
                                {book.author} — {book.year || "-"}
                              </div>
                              <div className="text-xs text-slate-400">
                                ISBN: {book.isbn || "-"}
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <span
                                className={`px-2 py-1 rounded-full text-xs ${
                                  book.status === "available"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-yellow-100 text-yellow-800"
                                }`}
                              >
                                {book.status}
                              </span>

                              <button
                                onClick={() => {
                                  setEditing(book);
                                  setShowForm(true);
                                }}
                                className="px-3 py-1 border rounded-md text-sm hover:bg-sky-50 transition"
                              >
                                Edit
                              </button>

                              <button
                                onClick={() => removeBook(book.id)}
                                className="px-3 py-1 border rounded-md text-sm text-red-600 hover:bg-red-50 transition"
                              >
                                Hapus
                              </button>
                            </div>
                          </motion.li>
                        ))}
                      </ul>
                    )}
                  </AnimatePresence>
                </div>
              </section>

              <aside>
                <motion.div
                  className="bg-white p-5 rounded-2xl shadow-md space-y-3 hover:shadow-lg transition"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="font-medium text-slate-700">Statistik</h3>
                  <div className="text-sm text-slate-600">
                    Total buku: <strong>{books.length}</strong>
                  </div>
                  <div className="text-sm text-slate-600">
                    Tersedia:{" "}
                    <strong>
                      {books.filter((b) => b.status === "available").length}
                    </strong>
                  </div>
                  <div className="text-sm text-slate-600">
                    Dipinjam:{" "}
                    <strong>
                      {books.filter((b) => b.status === "borrowed").length}
                    </strong>
                    
                  </div>
                  {/* Impor / Ekspor JSON */}
<div className="mt-6">
  <h4 className="text-sm font-medium mb-1 text-slate-700">Impor / Ekspor</h4>
  <div className="flex gap-2">
    <button
      onClick={() => {
        const data = JSON.stringify(books, null, 2);
        const blob = new Blob([data], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "books.json";
        a.click();
        URL.revokeObjectURL(url);
      }}
      className="px-3 py-2 border rounded-md text-sm hover:bg-sky-50 transition"
    >
      Ekspor JSON
    </button>

    <label className="px-3 py-2 border rounded-md text-sm cursor-pointer hover:bg-sky-50 transition">
      Impor JSON
      <input
        type="file"
        accept="application/json"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            try {
              const parsed = JSON.parse(ev.target.result);
              if (Array.isArray(parsed)) {
                const merged = [
                  ...books,
                  ...parsed.map((b) => ({
                    id: b.id || crypto.randomUUID(),
                    title: b.title || "Tanpa Judul",
                    author: b.author || "-",
                    year: b.year || "-",
                    isbn: b.isbn || "-",
                    status: b.status || "available",
                  })),
                ];
                setBooks(merged);
                setNotification("✅ Data berhasil diimpor.");
              } else {
                alert("Format file tidak sesuai.");
              }
            } catch (err) {
              alert("Gagal membaca file: " + err.message);
            }
          };
          reader.readAsText(file);
        }}
      />
    </label>
  </div>
</div>

                </motion.div>
              </aside>
            </main>
          </>
        )}

        {/* -------------------- HALAMAN ABOUT -------------------- */}
        {page === "about" && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-10"
          >
            <h2 className="text-3xl font-semibold text-slate-800 mb-3">
              Tentang Kami
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mb-8">
              Perpustakaan Digital Cendikia adalah sistem manajemen buku berbasis
              web yang dirancang untuk mempermudah pengelolaan koleksi buku.
              Proyek ini dikembangkan oleh{" "}
              <strong>Irsyad Adfiansha Hidayat</strong> sebagai bagian dari
              eksplorasi React{" "}
              
            </p>

            <img
              src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80"
              alt="About Us"
              className="mx-auto rounded-2xl shadow-md mb-8 w-full max-w-3xl"
            />

            <p className="text-slate-500 text-sm">
              Dibangun menggunakan React, TailwindCSS, dan Framer
              Motion.
            </p>
          </motion.section>
        )}

        {/* -------------------- FOOTER -------------------- */}
        <footer className="mt-20 text-center text-sm text-slate-500 border-t pt-6">
          <p>© 2025 — React Library Manager</p>
          <p className="mt-1">
            Made using React &
            TailwindCSS
          </p>
        </footer>
      </motion.div>

      {/* -------------------- MODAL FORM -------------------- */}
      <AnimatePresence>
        {showForm && (
          <BookForm
            key="form"
            initial={editing}
            onClose={() => {
              setShowForm(false);
              setEditing(null);
            }}
            onAdd={(payload) => {
              addBook(payload);
              setShowForm(false);
            }}
            onUpdate={(id, payload) => {
              updateBook(id, payload);
              setShowForm(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* -------------------- NOTIFIKASI -------------------- */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed right-6 bottom-6 bg-slate-800 text-white px-4 py-2 rounded-md shadow-md"
          >
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ----------------------------- FORM TAMBAH / EDIT BUKU ----------------------------- */
function BookForm({ initial = null, onClose, onAdd, onUpdate }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [author, setAuthor] = useState(initial?.author || "");
  const [year, setYear] = useState(initial?.year || "");
  const [isbn, setIsbn] = useState(initial?.isbn || "");
  const [status, setStatus] = useState(initial?.status || "available");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return alert("Judul harus diisi");
    const payload = {
      title: title.trim(),
      author: author.trim() || "-",
      year: year ? Number(year) : undefined,
      isbn: isbn.trim() || undefined,
      status,
    };
    if (initial && initial.id) onUpdate(initial.id, payload);
    else onAdd(payload);
  }

  return (
    <motion.div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.form
        onSubmit={handleSubmit}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-lg bg-white rounded-2xl p-6 shadow-lg"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-slate-800">
            {initial ? "Edit Buku" : "Tambah Buku"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-500 hover:text-slate-700 transition"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="text-sm">Judul</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-sky-500 outline-none transition"
            />
          </div>

          <div>
            <label className="text-sm">Penulis</label>
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-sky-500 outline-none transition"
            />
          </div>

          <div>
            <label className="text-sm">Tahun</label>
            <input
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-sky-500 outline-none transition"
              type="number"
            />
          </div>

          <div>
            <label className="text-sm">ISBN</label>
            <input
              value={isbn}
              onChange={(e) => setIsbn(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-sky-500 outline-none transition"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-sky-500 outline-none transition"
            >
              <option value="available">available</option>
              <option value="borrowed">borrowed</option>
            </select>
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border rounded-md hover:bg-slate-50 transition"
          >
            Batal
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-sky-600 text-white rounded-md hover:bg-sky-700 transition"
          >
            {initial ? "Simpan" : "Tambah"}
          </button>
        </div>
      </motion.form>
    </motion.div>
  );
}
