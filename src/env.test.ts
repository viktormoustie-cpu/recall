import { describe, expect, it } from "vitest";
import { requireEnv } from "./env.ts";

describe("requireEnv", () => {
  it("returns the value when the variable is set", () => {
    expect(requireEnv("ANTHROPIC_API_KEY", { ANTHROPIC_API_KEY: "test-value" })).toBe("test-value");
  });

  it("throws a helpful error when the variable is missing", () => {
    expect(() => requireEnv("ANTHROPIC_API_KEY", {})).toThrow(/Copy \.env\.example/);
  });

  it("treats a blank value as missing", () => {
    expect(() => requireEnv("ANTHROPIC_API_KEY", { ANTHROPIC_API_KEY: "   " })).toThrow();
  });
});
