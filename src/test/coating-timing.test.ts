import { describe, expect, it } from "vitest";
import { COATING_DURATIONS, coatingStageStart, coatingTiming } from "@/lib/coating-timing";

describe("coating stage durations", () => {
  it("lets visitors jump to any stage, including returning to the first", () => {
    for (const stage of [2, 1, 0, 2, 0]) {
      expect(coatingTiming(coatingStageStart(stage)).stage).toBe(stage);
    }
  });
  it("extends application from 4.5 to 6.5 seconds", () => {
    expect(COATING_DURATIONS[0]).toBe(4.5 + 2);
    expect(coatingTiming(6.49).stage).toBe(0);
    expect(coatingTiming(6.5).stage).toBe(1);
  });
  it("extends gloss from 2.6 to 4.6 seconds", () => {
    expect(COATING_DURATIONS[1]).toBe(2.6 + 2);
    expect(coatingTiming(11.09).stage).toBe(1);
    expect(coatingTiming(11.1).stage).toBe(2);
  });
  it("extends rain from 2.9 to 4.9 seconds before restarting", () => {
    expect(COATING_DURATIONS[2]).toBe(2.9 + 2);
    expect(coatingTiming(15.99).stage).toBe(2);
    expect(coatingTiming(16).stage).toBe(0);
    expect(coatingTiming(14).waterTime).toBeCloseTo(2.9);
  });
});