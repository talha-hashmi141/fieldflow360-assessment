import { describe, it, expect } from "vitest";
import { isWithinBounds, matchesSearch } from "../geo";
import type { User } from "@/features/users/types/user";
import type { MapBounds } from "@/types/map";

const user: User = { id: 1, name: "Alice Smith", lat: 40, lng: -74 };

describe("isWithinBounds", () => {
  it("returns true when bounds is null", () => {
    expect(isWithinBounds(user, null)).toBe(true);
  });

  it("returns true when user is inside normal bounds", () => {
    const bounds: MapBounds = { north: 50, south: 30, east: -60, west: -80 };
    expect(isWithinBounds(user, bounds)).toBe(true);
  });

  it("returns false when user is outside bounds (latitude)", () => {
    const bounds: MapBounds = { north: 30, south: 20, east: -60, west: -80 };
    expect(isWithinBounds(user, bounds)).toBe(false);
  });

  it("returns false when user is outside bounds (longitude)", () => {
    const bounds: MapBounds = { north: 50, south: 30, east: -80, west: -100 };
    expect(isWithinBounds(user, bounds)).toBe(false);
  });

  it("includes users on boundary edges", () => {
    const bounds: MapBounds = { north: 40, south: 40, east: -74, west: -74 };
    expect(isWithinBounds(user, bounds)).toBe(true);
  });

  it("handles dateline wrap (west > east)", () => {
    const wrapUser: User = { id: 2, name: "Bob", lat: 35, lng: 170 };
    const bounds: MapBounds = { north: 50, south: 20, east: -160, west: 160 };
    expect(isWithinBounds(wrapUser, bounds)).toBe(true);
  });

  it("excludes users outside dateline-wrapped bounds", () => {
    const midUser: User = { id: 3, name: "Carol", lat: 35, lng: 0 };
    const bounds: MapBounds = { north: 50, south: 20, east: -160, west: 160 };
    expect(isWithinBounds(midUser, bounds)).toBe(false);
  });
});

describe("matchesSearch", () => {
  it("returns true when query is empty", () => {
    expect(matchesSearch(user, "")).toBe(true);
  });

  it("matches case-insensitively", () => {
    expect(matchesSearch(user, "alice")).toBe(true);
    expect(matchesSearch(user, "SMITH")).toBe(true);
  });

  it("matches partial name", () => {
    expect(matchesSearch(user, "lic")).toBe(true);
  });

  it("returns false when name does not match", () => {
    expect(matchesSearch(user, "Bob")).toBe(false);
  });
});
