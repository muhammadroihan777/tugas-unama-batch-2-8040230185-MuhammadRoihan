import { useState } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext.jsx";
import { useContacts } from "./hooks/useContacts.js";
import Header from "./components/Header.jsx";
import ContactForm from "./components/ContactForm.jsx";
import ContactList from "./components/ContactList.jsx";

const ENDPOINT_MAP = {
  normal: "/contacts.json",
  empty: "/contacts-empty.json",
  error: "/contacts-tidak-ada.json",
};

function getInitialSourceMode() {
  const params = new URLSearchParams(window.location.search);
  const source = params.get("source");
  if (source === "empty" || source === "error") {
    return source;
  }
  return "normal";
}

function ContactsWorkspace() {
  const { theme } = useTheme();
  const [sourceMode, setSourceMode] = useState(getInitialSourceMode);
  const [editingContact, setEditingContact] = useState(null);

  const endpoint = ENDPOINT_MAP[sourceMode] || ENDPOINT_MAP.normal;
  const {
    contacts,
    status,
    error,
    retry,
    addContact,
    updateContact,
    deleteContact,
  } = useContacts(endpoint);

  const handleChangeSource = (nextMode) => {
    setEditingContact(null);
    setSourceMode(nextMode);
  };

  const handleSubmitContact = (payload) => {
    if (payload.id) {
      updateContact(payload);
      setEditingContact(null);
    } else {
      addContact(payload);
    }
  };

  const handleDeleteContact = (id) => {
    deleteContact(id);
    if (editingContact && editingContact.id === id) {
      setEditingContact(null);
    }
  };

  return (
    <div className={`page-root theme-${theme}`}>
      <div className="app-shell">
        <Header sourceMode={sourceMode} onChangeSource={handleChangeSource} />

        <main className="main-stack">
          <ContactForm
            editingContact={editingContact}
            onSubmitContact={handleSubmitContact}
            onCancelEdit={() => setEditingContact(null)}
          />

          <ContactList
            contacts={contacts}
            status={status}
            error={error}
            onRetry={retry}
            onResetToNormal={() => handleChangeSource("normal")}
            onEdit={(contact) => setEditingContact(contact)}
            onDelete={handleDeleteContact}
            editingId={editingContact ? editingContact.id : null}
          />
        </main>

        <footer className="app-footer">
          &copy; 2026 UNAMA Batch 2 — Muhammad Roihan (8040230185)
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ContactsWorkspace />
    </ThemeProvider>
  );
}

export default App;
