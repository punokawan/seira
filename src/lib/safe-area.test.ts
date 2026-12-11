// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { safeAreaInsets } from "./safe-area";

afterEach(() => vi.restoreAllMocks());

describe("the phone's safe area", () => {
  it("reads the insets the browser resolves for env(safe-area-inset-*)", () => {
    vi.spyOn(window, "getComputedStyle").mockReturnValue({ paddingTop: "59px", paddingRight: "0px", paddingBottom: "34px", paddingLeft: "" } as CSSStyleDeclaration);
    expect(safeAreaInsets()).toEqual({ top: 59, right: 0, bottom: 34, left: 0 });
  });

  it("is zero where the browser reports no insets, and reuses one hidden probe", () => {
    safeAreaInsets();
    expect(safeAreaInsets()).toEqual({ top: 0, right: 0, bottom: 0, left: 0 });
    expect(document.querySelectorAll('body > div[aria-hidden="true"]')).toHaveLength(1);
  });
});
