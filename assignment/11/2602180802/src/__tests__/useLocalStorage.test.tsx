import { act, renderHook } from "@testing-library/react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

beforeEach(() => window.localStorage.clear());

describe("useLocalStorage", () => {
  it("falls back to the initial value when nothing is stored", () => {
    const { result } = renderHook(() => useLocalStorage("k", "newest"));
    expect(result.current[0]).toBe("newest");
  });

  it("reads an existing value from localStorage", () => {
    window.localStorage.setItem("k", JSON.stringify("oldest"));
    const { result } = renderHook(() => useLocalStorage("k", "newest"));
    expect(result.current[0]).toBe("oldest");
  });

  it("persists updates to localStorage", () => {
    const { result } = renderHook(() => useLocalStorage("k", "newest"));
    act(() => result.current[1]("title-asc"));
    expect(result.current[0]).toBe("title-asc");
    expect(window.localStorage.getItem("k")).toBe(JSON.stringify("title-asc"));
  });
});
