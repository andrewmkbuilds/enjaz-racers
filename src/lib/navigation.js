// Native back control: return to the previous screen, or fall back to a safe
// page when the app was opened straight onto a deep link (so back never leaves
// the store app).
export function goBack(router, fallback = "/") {
  if (typeof window !== "undefined" && window.history.length > 1) {
    router.history.back();
    return;
  }
  router.navigate({ to: fallback });
}