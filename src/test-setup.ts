import "@testing-library/jest-dom";
import { vi } from "vitest";

// Mock dla globalnych obiektów przeglądarki
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Globalne mocki dla testów
const mockResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}));

// Użyj globalThis dla kompatybilności między środowiskami
if (typeof globalThis !== "undefined") {
  (globalThis as any).ResizeObserver = mockResizeObserver;
}
