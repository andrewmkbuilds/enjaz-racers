// One IntersectionObserver shared by every reveal element on the page.
let observer = null;
const callbacks = new WeakMap();

function getObserver() {
  if (observer) return observer;
  if (typeof IntersectionObserver === "undefined") return null;

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const callback = callbacks.get(entry.target);
        if (callback) callback();
        observer.unobserve(entry.target);
        callbacks.delete(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  return observer;
}

export function observeOnce(element, callback) {
  const instance = getObserver();
  if (!instance) {
    callback();
    return () => {};
  }

  callbacks.set(element, callback);
  instance.observe(element);

  return () => {
    instance.unobserve(element);
    callbacks.delete(element);
  };
}