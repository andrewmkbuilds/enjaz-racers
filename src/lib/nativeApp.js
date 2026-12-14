// Store-app detection. The web build never matches, so native-only chrome
// stays out of the website on phones and desktops.
const fromQuery = (() => {
  if (typeof window === "undefined") return false;
  try {
    return new URLSearchParams(window.location.search).get("base44_native") === "1";
  } catch (error) {
    return false;
  }
})();

export function isNativeApp() {
  if (typeof window === "undefined") return false;
  if (window.base44App) return true;
  return fromQuery;
}