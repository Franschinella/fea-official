export function getRoute() {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const parts = raw.split("/").filter(Boolean);
  const path = parts.length > 0 ? `/${parts.join("/")}` : "/";
  return { path, parts };
}

export function onRouteChange(handler) {
  window.addEventListener("hashchange", () => handler(getRoute()));
  window.addEventListener("DOMContentLoaded", () => handler(getRoute()));
}
