import { useTheme } from "../context/ThemeContext.jsx";

function Header({ sourceMode, onChangeSource }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header className={`app-header app-header--${theme}`}>
      <div className="header-top">
        <div>
          <p className="eyebrow">UNAMA Batch 2 · React State &amp; Data</p>
          <h1>Buku Kontak</h1>
        </div>
        <button
          type="button"
          className="btn btn-theme"
          aria-pressed={isDark}
          onClick={toggleTheme}
        >
          {isDark ? "Mode terang" : "Mode gelap"}
        </button>
      </div>

      <div className="source-switcher" role="group" aria-label="Simulasi sumber fetch fixture">
        <span className="source-label">Sumber fetch:</span>
        <button
          type="button"
          className={`chip ${sourceMode === "normal" ? "chip--active" : ""}`.trim()}
          onClick={() => onChangeSource("normal")}
        >
          Normal
        </button>
        <button
          type="button"
          className={`chip ${sourceMode === "empty" ? "chip--active" : ""}`.trim()}
          onClick={() => onChangeSource("empty")}
        >
          Kosong
        </button>
        <button
          type="button"
          className={`chip ${sourceMode === "error" ? "chip--active" : ""}`.trim()}
          onClick={() => onChangeSource("error")}
        >
          Simulasi gagal
        </button>
      </div>
    </header>
  );
}

export default Header;
