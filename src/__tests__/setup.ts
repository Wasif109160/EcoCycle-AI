import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// Mock next/navigation for page smoke tests
vi.mock("next/navigation", () => ({
  usePathname: () => "/customer",
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
}));

// Mock IntersectionObserver for jsdom
class MockIntersectionObserver {
  observe() {}
  disconnect() {}
  unobserve() {}
}
Object.defineProperty(window, "IntersectionObserver", {
  writable: true,
  value: MockIntersectionObserver,
});
