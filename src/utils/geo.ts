import type { MapBounds } from "@/types/map";
import type { User } from "@/features/users/types/user";

export function isWithinBounds(user: User, bounds: MapBounds | null): boolean {
  if (!bounds) return true;

  const latOk = user.lat >= bounds.south && user.lat <= bounds.north;

  // Handle dateline wrap: when west > east the viewport crosses +/-180
  const lngOk =
    bounds.west <= bounds.east
      ? user.lng >= bounds.west && user.lng <= bounds.east
      : user.lng >= bounds.west || user.lng <= bounds.east;

  return latOk && lngOk;
}

export function matchesSearch(user: User, query: string): boolean {
  if (!query) return true;
  return user.name.toLowerCase().includes(query.toLowerCase());
}
