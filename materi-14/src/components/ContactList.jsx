import { useTheme } from "../context/ThemeContext.jsx";

function ContactList({
  contacts,
  status,
  error,
  onRetry,
  onResetToNormal,
  onEdit,
  onDelete,
  editingId,
}) {
  const { theme } = useTheme();

  return (
    <section
      className={`card contact-list-section contact-list-section--${theme}`}
      aria-labelledby="list-heading"
    >
      <div className="list-header">
        <h2 id="list-heading" className="section-title" style={{ marginBottom: 0 }}>
          Daftar Kontak
        </h2>
        <span className="count-pill" data-testid="contact-count">
          {contacts.length} kontak
        </span>
      </div>

      {status === "loading" && (
        <p className="state-box state-loading" role="status">
          Memuat daftar kontak...
        </p>
      )}

      {status === "error" && (
        <div className="state-box state-error" role="alert">
          <p className="error-title">Gagal memuat kontak.</p>
          <p className="error-detail">{error}</p>
          <div className="error-actions">
            <button type="button" className="btn btn-primary" onClick={onRetry}>
              Coba lagi
            </button>
            <button type="button" className="btn btn-secondary" onClick={onResetToNormal}>
              Muat Fixture Normal
            </button>
          </div>
        </div>
      )}

      {status === "success" && contacts.length === 0 && (
        <p className="state-box state-empty" data-testid="empty-contacts">
          Belum ada kontak.
        </p>
      )}

      {status === "success" && contacts.length > 0 && (
        <ul className="contact-list" aria-label="Daftar kontak tersimpan">
          {contacts.map((contact) => (
            <li
              key={contact.id}
              data-contact-id={contact.id}
              className={`contact-item ${editingId === contact.id ? "contact-item--editing" : ""}`.trim()}
            >
              <div className="contact-info">
                <p className="contact-name">
                  {contact.name}
                  <span className="category-tag">{contact.category}</span>
                </p>
                <p className="contact-meta">
                  {contact.email} · ID: <code>{contact.id}</code>
                </p>
              </div>
              <div className="contact-actions">
                <button
                  type="button"
                  className="btn btn-edit"
                  onClick={() => onEdit(contact)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-delete"
                  onClick={() => onDelete(contact.id)}
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ContactList;
