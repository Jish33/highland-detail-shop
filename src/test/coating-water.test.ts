import { describe, expect, it } from "vitest";
import { RAIN_FALL_SECONDS, waterCycle } from "@/lib/coating-water";

describe("consistent rain and runoff", () => {
  it("keeps falling speed constant for different droplet phases", () => {
    for (const phase of [0, 0.3, 0.8]) {
      const offset = phase * (2.2 + phase * 0.6);
      expect(waterCycle(0.21 - offset, phase).fall).toBeCloseTo(0.5);
    }
  });
  it("begins runoff only when rain reaches the car", () => {
    expect(waterCycle(0.3, 0).falling).toBe(true);
    expect(waterCycle(0.3, 0).runoff).toBe(0);
    expect(waterCycle(RAIN_FALL_SECONDS, 0).falling).toBe(false);
    expect(waterCycle(RAIN_FALL_SECONDS, 0).runoff).toBe(0);
    expect(waterCycle(0.8, 0).runoff).toBeGreaterThan(0);
  });
});