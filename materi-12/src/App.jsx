import { useState } from "react";
import GreetingBanner from "./components/GreetingBanner.jsx";
import MentorCard from "./components/MentorCard.jsx";
import CustomButton from "./components/CustomButton.jsx";
import SessionTimer from "./components/SessionTimer.jsx";

const MENTORS = [
  {
    id: "m1",
    name: "Dinda Putri",
    expertise: "HTML / CSS & Tata Letak Responsif",
    sessionLabel: "Sesi Pagi",
    bio: "Membimbing penyusunan struktur semantik HTML5, CSS Grid, Flexbox, dan aksesibilitas antarmuka.",
    className: "mentor-card--featured",
    style: { borderTop: "4px solid #2563eb" },
  },
  {
    id: "m2",
    name: "Andi Pratama",
    expertise: "JavaScript & React Dasar",
    sessionLabel: "Sesi Siang",
    bio: "Membahas konsep komponen, props, state, serta pengelolaan siklus hidup interval dengan useEffect.",
    className: "",
    style: { borderTop: "4px solid #0d9488", backgroundColor: "#f8fffd" },
  },
];

function App() {
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div className="app-container">
      <GreetingBanner
        title="Panel Sesi Belajar"
        participant="peserta"
        subtitle="Pantau mentor aktif dan ukur durasi sesi praktik Anda secara disiplin."
      />

      <main>
        <section aria-labelledby="mentor-heading">
          <h2 id="mentor-heading" className="section-title">
            Profil Mentor Sesi
          </h2>
          <div className="mentor-grid">
            {MENTORS.map((mentor) => (
              <MentorCard
                key={mentor.id}
                name={mentor.name}
                expertise={mentor.expertise}
                sessionLabel={mentor.sessionLabel}
                bio={mentor.bio}
                className={mentor.className}
                style={mentor.style}
              />
            ))}
          </div>
        </section>

        <section className="timer-section" aria-labelledby="timer-heading">
          <div className="timer-header">
            <h2 id="timer-heading" className="section-title" style={{ marginBottom: 0 }}>
              Penghitung Waktu Sesi
            </h2>
            <CustomButton
              variant="secondary"
              onClick={() => setShowTimer((prev) => !prev)}
            >
              {showTimer ? "Sembunyikan" : "Tampilkan"}
            </CustomButton>
          </div>

          {showTimer ? (
            <SessionTimer />
          ) : (
            <p className="timer-hidden-note">
              Timer sedang disembunyikan (komponen dilepas dan interval dibersihkan). Klik &ldquo;Tampilkan&rdquo; untuk memulai kembali dari 00:00.
            </p>
          )}
        </section>
      </main>

      <footer className="app-footer">
        &copy; 2026 UNAMA Batch 2 — Muhammad Roihan (8040230185)
      </footer>
    </div>
  );
}

export default App;
