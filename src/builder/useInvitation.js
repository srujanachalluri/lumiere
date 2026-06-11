import { useState, useEffect, useCallback, useRef } from "react";
import { DEFAULT_INVITATION } from "./config";

const KEY = "lumiere.invitation.v1";

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...DEFAULT_INVITATION, ...JSON.parse(raw) };
  } catch {
    /* ignore malformed storage */
  }
  return DEFAULT_INVITATION;
}

/* Single source of truth for the invitation document, persisted to
   localStorage so a couple's work survives a reload. */
export default function useInvitation() {
  const [data, setData] = useState(load);
  const [savedAt, setSavedAt] = useState(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = setTimeout(() => {
      try {
        localStorage.setItem(KEY, JSON.stringify(data));
        setSavedAt(Date.now());
      } catch {
        /* storage full / unavailable */
      }
    }, 400);
    return () => clearTimeout(t);
  }, [data]);

  const update = useCallback((patch) => {
    setData((d) => ({ ...d, ...patch }));
  }, []);

  const reset = useCallback(() => setData(DEFAULT_INVITATION), []);

  // guest helpers
  const addGuest = useCallback(
    (name, email) =>
      setData((d) => ({
        ...d,
        guests: [...d.guests, { id: Date.now(), name, email, rsvp: "pending" }],
      })),
    []
  );
  const updateGuest = useCallback(
    (id, patch) =>
      setData((d) => ({
        ...d,
        guests: d.guests.map((g) => (g.id === id ? { ...g, ...patch } : g)),
      })),
    []
  );
  const removeGuest = useCallback(
    (id) => setData((d) => ({ ...d, guests: d.guests.filter((g) => g.id !== id) })),
    []
  );

  return { data, update, reset, addGuest, updateGuest, removeGuest, savedAt };
}
