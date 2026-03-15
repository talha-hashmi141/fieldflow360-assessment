import { create } from "zustand";
import type { User } from "@/features/users/types/user";
import type { LatLng, MapBounds } from "@/types/map";
import { isWithinBounds, matchesSearch } from "@/utils/geo";

interface UserMapState {
  allUsers: User[];
  visibleUsers: User[];
  selectedUserId: number | null;
  searchQuery: string;
  viewportCenter: LatLng;
  zoom: number;
  bounds: MapBounds | null;

  setUsers: (users: User[]) => void;
  setSelectedUser: (id: number | null) => void;
  selectAndCenter: (user: User) => void;
  setSearchQuery: (query: string) => void;
  syncViewport: (bounds: MapBounds, center: LatLng, zoom: number) => void;
}

function filterVisible(
  users: User[],
  bounds: MapBounds | null,
  query: string
): User[] {
  return users.filter(
    (u) => isWithinBounds(u, bounds) && matchesSearch(u, query)
  );
}

export const useUserMapStore = create<UserMapState>((set, get) => ({
  allUsers: [],
  visibleUsers: [],
  selectedUserId: null,
  searchQuery: "",
  viewportCenter: { lat: 20, lng: 0 },
  zoom: 2,
  bounds: null,

  setUsers: (allUsers) => {
    const { bounds, searchQuery } = get();
    set({ allUsers, visibleUsers: filterVisible(allUsers, bounds, searchQuery) });
  },

  setSelectedUser: (selectedUserId) => set({ selectedUserId }),

  selectAndCenter: (user) =>
    set({
      selectedUserId: user.id,
      viewportCenter: { lat: user.lat, lng: user.lng },
      zoom: 8,
    }),

  setSearchQuery: (searchQuery) => {
    const { allUsers, bounds } = get();
    set({ searchQuery, visibleUsers: filterVisible(allUsers, bounds, searchQuery) });
  },

  syncViewport: (bounds, viewportCenter, zoom) => {
    const { allUsers, searchQuery } = get();
    set({
      bounds,
      viewportCenter,
      zoom,
      visibleUsers: filterVisible(allUsers, bounds, searchQuery),
    });
  },
}));
