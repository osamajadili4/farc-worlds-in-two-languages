import "@testing-library/jest-dom/vitest";

Object.defineProperty(window, "scrollTo", { writable: true, value: () => {} });
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

const storage = new Map<string, string>();
Object.defineProperty(window, "localStorage", {
  configurable: true,
  value: {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, String(value)),
    removeItem: (key: string) => storage.delete(key),
    clear: () => storage.clear(),
  },
});
if (!("showModal" in HTMLDialogElement.prototype))
  Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
    value() {
      this.setAttribute("open", "");
    },
  });
if (!("close" in HTMLDialogElement.prototype))
  Object.defineProperty(HTMLDialogElement.prototype, "close", {
    value() {
      this.removeAttribute("open");
      this.dispatchEvent(new Event("close"));
    },
  });
if (!("IntersectionObserver" in window))
  Object.defineProperty(window, "IntersectionObserver", {
    value: class {
      private callback: IntersectionObserverCallback;
      constructor(callback: IntersectionObserverCallback) {
        this.callback = callback;
      }
      observe(target: Element) {
        this.callback(
          [{ target, isIntersecting: true, intersectionRatio: 1 } as IntersectionObserverEntry],
          this as unknown as IntersectionObserver,
        );
      }
      unobserve() {}
      disconnect() {}
    },
  });
if (!("MutationObserver" in window))
  Object.defineProperty(window, "MutationObserver", {
    value: class {
      observe() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    },
  });
Object.defineProperty(Element.prototype, "scrollIntoView", { configurable: true, value: () => {} });
