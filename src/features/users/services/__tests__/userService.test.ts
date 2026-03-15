import { describe, it, expect } from "vitest";
import { generateUsers } from "../userService";

describe("generateUsers", () => {
  it("returns the requested number of users", () => {
    expect(generateUsers(100)).toHaveLength(100);
    expect(generateUsers(0)).toHaveLength(0);
  });

  it("each user has valid id, name, lat, lng", () => {
    const users = generateUsers(50);

    for (const user of users) {
      expect(user.id).toBeTypeOf("number");
      expect(user.name).toBeTypeOf("string");
      expect(user.name.length).toBeGreaterThan(0);
      expect(user.lat).toBeGreaterThanOrEqual(-90);
      expect(user.lat).toBeLessThanOrEqual(90);
      expect(user.lng).toBeGreaterThanOrEqual(-180);
      expect(user.lng).toBeLessThanOrEqual(180);
    }
  });

  it("produces deterministic output (seeded random)", () => {
    const first = generateUsers(20);
    const second = generateUsers(20);

    expect(first).toEqual(second);
  });

  it("assigns sequential ids starting at 1 by default", () => {
    const users = generateUsers(5);
    const ids = users.map((u) => u.id);
    expect(ids).toEqual([1, 2, 3, 4, 5]);
  });

  it("assigns sequential ids starting at custom startId", () => {
    const users = generateUsers(3, 11);
    const ids = users.map((u) => u.id);
    expect(ids).toEqual([11, 12, 13]);
  });
});
