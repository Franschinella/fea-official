// assets/js/utils.js
export function safeUrl(url, { allowHash = false } = {}) {
  if (typeof url !== "string") return "#";
  const trimmed = url.trim();
  if (allowHash && trimmed.startsWith("#/")) return trimmed;
  try {
    const parsed = new URL(trimmed, window.location.origin);
    if (parsed.protocol === "https:" || parsed.protocol === "http:")
      return parsed.href;
  } catch {
    return "#";
  }
  return "#";
}

export function createEl(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") el.textContent = v;
    else if (v !== null && v !== undefined) el.setAttribute(k, String(v));
  }
  for (const child of children) {
    if (typeof child === "string")
      el.appendChild(document.createTextNode(child));
    else if (child) el.appendChild(child);
  }
  return el;
}
