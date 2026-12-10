const K = "Sk!9v#Q2";
const CTRL = /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028\u2029\u202a-\u202e\u2066-\u2069]/g;
const BAD_KEYS = new Set(["__proto__", "constructor", "prototype"]);

export const unmask = (b64) =>
  new TextDecoder().decode(
    Uint8Array.from(atob(b64), (c, i) => c.charCodeAt(0) ^ K.charCodeAt(i % K.length))
  );

export const cleanText = (value, max = 60) =>
  String(value ?? "")
    .normalize("NFC")
    .replace(CTRL, " ")
    .replace(/[<>`{}\\|^~[\]]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

export const cleanName = (value) => cleanText(value, 60);

export const clampQty = (n) => Math.min(99, Math.max(1, Math.trunc(Number(n)) || 1));

export function safeParse(raw, maxLen = 20000) {
  if (typeof raw !== "string" || raw.length > maxLen) return null;
  try {
    return JSON.parse(raw, (k, v) => (BAD_KEYS.has(k) ? undefined : v));
  } catch {
    return null;
  }
}

export function loadFavorites(key, validIds) {
  try {
    const list = safeParse(window.localStorage.getItem(key));
    return new Set(Array.isArray(list) ? list.filter((id) => validIds.has(id)).slice(0, 500) : []);
  } catch {
    return new Set();
  }
}

export function deepFreeze(obj) {
  if (obj && typeof obj === "object" && !Object.isFrozen(obj)) {
    Object.freeze(obj);
    Object.values(obj).forEach(deepFreeze);
  }
  return obj;
}

export function hardenRuntime() {
  if (window.top !== window.self) {
    try {
      window.top.location = window.self.location;
    } catch {
      document.documentElement.style.display = "none";
    }
  }
  const typing = (e) => /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
  document.addEventListener("contextmenu", (e) => !typing(e) && e.preventDefault());
  document.addEventListener("dragstart", (e) => e.target.tagName === "IMG" && e.preventDefault());
  document.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    if (e.key === "F12" || (mod && (k === "u" || k === "s")) || (mod && e.shiftKey && "ijc".includes(k)) || (e.metaKey && e.altKey && "ijcu".includes(k))) {
      e.preventDefault();
    }
  });
}
