import { describe, expect, it } from "vitest";
import Parser from "../src/core/Parser";

const withDataset = (dataset: Record<string, string>) =>
  ({ dataset } as unknown as HTMLElement);

describe("Parser.parseElementOptions", () => {
  it("treats a bare data-motion-once attribute as true", () => {
    expect(
      Parser.parseElementOptions(withDataset({ motionOnce: "" }), {
        once: false,
      }).once,
    ).toBe(true);
  });

  it("treats data-motion-once=false as false", () => {
    expect(
      Parser.parseElementOptions(withDataset({ motionOnce: "false" }), {
        once: true,
      }).once,
    ).toBe(false);
  });

  it("falls back to the global animation name", () => {
    expect(
      Parser.parseElementOptions(withDataset({ mtnz: "" }), {
        animation: "fade-up",
      }).animation,
    ).toBe("fade-up");
  });
});
