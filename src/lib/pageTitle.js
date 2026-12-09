// Prerendered pages arrive with their own <title> and a canonical link to themselves. On the page a visit
// starts on, keep that title, so search engines that run JavaScript index it instead of the short in-app one.
const normal = (path) => path.replace(/\/+$/, "") || "/";

const landing = (() => {
  if (typeof document === "undefined") return null;
  const path = normal(window.location.pathname);
  const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "";
  return normal(canonical.replace(/^https?:\/\/[^/]+/, "")) === path ? { path, title: document.title } : null;
})();

export function setPageTitle(title) {
  document.title = landing && normal(window.location.pathname) === landing.path ? landing.title : title;
}
