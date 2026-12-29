import { useEffect, useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CATEGORIES = ["Teman", "Kampus", "Mentor", "Kerja"];

function ContactForm({ editingContact, onSubmitContact, onCancelEdit }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("Teman");
  const [errors, setErrors] = useState({});

  // Isi controlled form secara otomatis saat pengguna memilih tombol Edit
  useEffect(() => {
    if (editingContact) {
      setName(editingContact.name);
      setEmail(editingContact.email);
      setCategory(editingContact.category);
      setErrors({});
    } else {
      setName("");
      setEmail("");
      setCategory("Teman");
      setErrors({});
    }
  }, [editingContact]);

  const validate = () => {
    const nextErrors = {};
    if (name.trim() === "") {
      nextErrors.name = "Nama wajib diisi.";
    }
    const trimmedEmail = email.trim();
    if (trimmedEmail === "") {
      nextErrors.email = "Email wajib diisi.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Format email tidak valid (contoh: nama@example.com).";
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmitContact({
      id: editingContact ? editingContact.id : undefined,
      name: name.trim(),
      email: email.trim(),
      category,
    });

    if (!editingContact) {
      setName("");
      setEmail("");
      setCategory("Teman");
    }
    setErrors({});
  };

  return (
    <section className="card" aria-labelledby="form-heading">
      <h2 id="form-heading" className="section-title">
        {editingContact ? `Edit Kontak (${editingContact.id})` : "Tambah Kontak Baru"}
      </h2>

      <form onSubmit={handleSubmit} className="contact-form" noValidate>
        <div className="field-group">
          <label htmlFor="contact-name">Nama</label>
          <input
            id="contact-name"
            type="text"
            value={name}
            placeholder="Contoh: Rina Sari"
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
          />
          {errors.name && (
            <p className="field-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            type="email"
            value={email}
            placeholder="contoh@example.com"
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
          />
          {errors.email && (
            <p className="field-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="contact-category">Kategori</label>
          <select
            id="contact-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingContact ? "Simpan Perubahan" : "Simpan"}
          </button>
          {editingContact && (
            <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
              Batal Edit
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ContactForm;
