import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { contactsReducer, initialContactsState } from "../reducers/contactsReducer.js";

// Custom hook useContacts: fetch data awal lewat useEffect + kelola state dengan useReducer
export function useContacts(endpoint = "/contacts.json") {
  const [state, dispatch] = useReducer(contactsReducer, initialContactsState);
  const [reloadTick, setReloadTick] = useState(0);
  const nextIdRef = useRef(100);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    async function loadContacts() {
      dispatch({ type: "FETCH_START" });

      try {
        const response = await fetch(endpoint, {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`Request gagal (HTTP ${response.status}).`);
        }

        const contentType = response.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
          throw new Error("Respons server bukan JSON yang valid.");
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("Format fixture kontak harus berupa array JSON.");
        }

        if (isActive) {
          dispatch({ type: "FETCH_SUCCESS", payload: data });
        }
      } catch (err) {
        if (err.name === "AbortError") return;
        if (isActive) {
          dispatch({
            type: "FETCH_ERROR",
            payload: err.message || "Gagal memuat kontak.",
          });
        }
      }
    }

    loadContacts();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [endpoint, reloadTick]);

  const retry = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  const addContact = useCallback(({ name, email, category }) => {
    const id = `ct-${nextIdRef.current}`;
    nextIdRef.current += 1;
    dispatch({
      type: "ADD_CONTACT",
      payload: { id, name, email, category },
    });
  }, []);

  const updateContact = useCallback(({ id, name, email, category }) => {
    dispatch({
      type: "UPDATE_CONTACT",
      payload: { id, name, email, category },
    });
  }, []);

  const deleteContact = useCallback((id) => {
    dispatch({
      type: "DELETE_CONTACT",
      payload: id,
    });
  }, []);

  return {
    contacts: state.contacts,
    status: state.status,
    error: state.error,
    retry,
    addContact,
    updateContact,
    deleteContact,
  };
}
