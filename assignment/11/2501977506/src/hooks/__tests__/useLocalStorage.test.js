import { act, renderHook } from "@testing-library/react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

beforeEach(() => window.localStorage.clear());

describe("useLocalStorage", () => {
  it("returns the initial value when nothing is stored", () => {
    const { result } = renderHook(() => useLocalStorage("k", "newest"));
    expect(result.current[0]).toBe("newest");
  });

  it("loads an existing stored value", () => {
    window.localStorage.setItem("k", JSON.stringify("due"));
    const { result } = renderHook(() => useLocalStorage("k", "newest"));
    expect(result.current[0]).toBe("due");
  });

  it("persists updates to localStorage", () => {
    const { result } = renderHook(() => useLocalStorage("k", "newest"));
    act(() => result.current[1]("priority"));
    expect(result.current[0]).toBe("priority");
    expect(JSON.parse(window.localStorage.getItem("k"))).toBe("priority");
  });
});
