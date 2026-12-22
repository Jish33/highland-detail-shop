import { describe, expect, it } from "vitest";

import { getShopStatus } from "@/lib/hours";

// December 2026 in Highland, NY is UTC-5.
const eastern = (iso: string) => new Date(`${iso}-05:00`);

describe("shop opening hours", () => {
  it("is open on weekdays from 9:00 am until 5:00 pm", () => {
    expect(getShopStatus(eastern("2026-12-21T08:59:00")).isOpen).toBe(false);
    expect(getShopStatus(eastern("2026-12-21T09:00:00")).isOpen).toBe(true);
    expect(getShopStatus(eastern("2026-12-25T16:59:00")).isOpen).toBe(true);
    expect(getShopStatus(eastern("2026-12-25T17:00:00")).isOpen).toBe(false);
  });

  it("is open on Saturday from 9:00 am until noon", () => {
    expect(getShopStatus(eastern("2026-12-26T11:59:00")).isOpen).toBe(true);
    expect(getShopStatus(eastern("2026-12-26T12:00:00")).isOpen).toBe(false);
  });

  it("is closed all day Sunday and points to Monday morning", () => {
    const status = getShopStatus(eastern("2026-12-27T11:00:00"));
    expect(status.isOpen).toBe(false);
    expect(status.label).toBe("Closed · opens 9:00 am tomorrow");
  });

  it("says when it opens next after Saturday noon", () => {
    expect(getShopStatus(eastern("2026-12-26T15:00:00")).label).toBe(
      "Closed · opens 9:00 am Monday",
    );
  });
});
