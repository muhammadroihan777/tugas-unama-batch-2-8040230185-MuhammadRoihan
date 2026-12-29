import { useCallback, useMemo, useRef, useState } from "react";
import TaskItem from "./components/TaskItem.jsx";

function App() {
  const [tasks, setTasks] = useState([]);
  const [titleInput, setTitleInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const titleInputRef = useRef(null);
  const nextIdRef = useRef(1);

  const createUniqueId = () => {
    const id = `task-${nextIdRef.current}`;
    nextIdRef.current += 1;
    return id;
  };

  const handleAddTask = (event) => {
    event.preventDefault();
    const trimmed = titleInput.trim();
    if (trimmed === "") {
      setErrorMessage("Judul tugas tidak boleh kosong.");
      titleInputRef.current?.focus();
      return;
    }

    const newTask = {
      id: createUniqueId(),
      title: trimmed,
      done: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setTitleInput("");
    setErrorMessage("");
    // Kembalikan fokus ke input judul menggunakan useRef
    titleInputRef.current?.focus();
  };

  // Fitur "Tambah 3 contoh": memanggil updater state fungsional 3 kali dalam 1 event
  const handleAddThreeSamples = () => {
    setErrorMessage("");
    const sampleTitles = [
      "Latihan DOM",
      "Review Hooks useMemo",
      "Praktik Functional Update",
    ];

    const firstItem = { id: createUniqueId(), title: sampleTitles[0], done: false };
    const secondItem = { id: createUniqueId(), title: sampleTitles[1], done: false };
    const thirdItem = { id: createUniqueId(), title: sampleTitles[2], done: false };

    setTasks((prev) => [...prev, firstItem]);
    setTasks((prev) => [...prev, secondItem]);
    setTasks((prev) => [...prev, thirdItem]);
  };

  // Callback stabil untuk TaskItem (memo) yang selalu menggunakan state terbaru
  const handleToggleTask = useCallback((taskId) => {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === taskId ? { ...item, done: !item.done } : item
      )
    );
  }, []);

  // Memoisasi hasil filter pencarian case-insensitive
  const filteredTasks = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    if (!keyword) return tasks;
    return tasks.filter((item) => item.title.toLowerCase().includes(keyword));
  }, [tasks, searchQuery]);

  const completedCount = useMemo(
    () => tasks.filter((item) => item.done).length,
    [tasks]
  );

  return (
    <div className="app-shell">
      <header className="app-header">
        <p className="eyebrow">UNAMA Batch 2 · React Hooks &amp; Rendering</p>
        <h1>Pengelola Tugas Belajar</h1>
        <p className="subtitle">
          Kelola tugas praktik harian dengan filter memoized, baris komponen <code>memo</code>, fokus otomatis <code>useRef</code>, dan batch update fungsional.
        </p>
      </header>

      <main className="panel">
        <form onSubmit={handleAddTask} className="task-form" noValidate>
          <input
            ref={titleInputRef}
            type="text"
            id="task-title-input"
            className="text-input"
            aria-label="Judul tugas baru"
            placeholder="Tulis judul tugas belajar..."
            value={titleInput}
            onChange={(e) => {
              setTitleInput(e.target.value);
              if (errorMessage) setErrorMessage("");
            }}
          />
          <button type="submit" className="btn btn-primary">
            Tambah
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleAddThreeSamples}
          >
            Tambah 3 contoh
          </button>
        </form>

        {errorMessage && (
          <p className="form-error" role="alert">
            {errorMessage}
          </p>
        )}

        <div className="toolbar">
          <div className="search-group">
            <label htmlFor="search-input" className="search-label">
              Cari
            </label>
            <input
              id="search-input"
              type="search"
              className="text-input"
              placeholder="Cari judul tugas (mis. dom)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="stats-badges">
            <span className="badge badge-info" data-testid="total-count">
              Total: {tasks.length}
            </span>
            <span className="badge badge-success" data-testid="done-count">
              Selesai: {completedCount}
            </span>
          </div>
        </div>

        {/* Conditional rendering 3 kondisi: daftar kosong, hasil pencarian kosong, daftar berisi item */}
        {tasks.length === 0 ? (
          <p className="empty-state" data-testid="empty-list">
            Belum ada tugas belajar. Tambahkan tugas pertama atau klik &ldquo;Tambah 3 contoh&rdquo;.
          </p>
        ) : filteredTasks.length === 0 ? (
          <p className="empty-state" data-testid="empty-search">
            Tidak ada tugas yang cocok.
          </p>
        ) : (
          <>
            <p className="filter-note" data-testid="filter-summary">
              {searchQuery.trim()
                ? `Filter menampilkan ${filteredTasks.length} hasil.`
                : `Menampilkan semua ${filteredTasks.length} tugas.`}
            </p>
            <ul className="task-list" aria-label="Daftar tugas belajar">
              {filteredTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={handleToggleTask}
                />
              ))}
            </ul>
          </>
        )}
      </main>

      <footer className="app-footer">
        &copy; 2026 UNAMA Batch 2 — Muhammad Roihan (8040230185)
      </footer>
    </div>
  );
}

export default App;
