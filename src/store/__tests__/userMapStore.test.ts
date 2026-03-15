import { describe, it, expect, beforeEach } from "vitest";
import { useUserMapStore } from "../userMapStore";
import type { User } from "@/features/users/types/user";
import type { MapBounds } from "@/types/map";

const mockUsers: User[] = [
  { id: 1, name: "Alice Smith", lat: 40, lng: -74 },
  { id: 2, name: "Bob Jones", lat: 51, lng: -0.1 },
  { id: 3, name: "Carol Lee", lat: -33, lng: 151 },
];

function reset() {
  useUserMapStore.setState({
    allUsers: [],
    visibleUsers: [],
    selectedUserId: null,
    searchQuery: "",
    viewportCenter: { lat: 20, lng: 0 },
    zoom: 2,
    bounds: null,
  });
}

describe("userMapStore", () => {
  beforeEach(reset);

  it("setUsers populates allUsers and computes visibleUsers", () => {
    useUserMapStore.getState().setUsers(mockUsers);

    const { allUsers, visibleUsers } = useUserMapStore.getState();
    expect(allUsers).toHaveLength(3);
    expect(visibleUsers).toHaveLength(3);
  });

  it("syncViewport filters visibleUsers by geographic bounds", () => {
    useUserMapStore.getState().setUsers(mockUsers);

    const europeNaBounds: MapBounds = {
      north: 60,
      south: 30,
      east: 10,
      west: -80,
    };
    useUserMapStore.getState().syncViewport(europeNaBounds, { lat: 45, lng: -35 }, 4);

    const { visibleUsers, viewportCenter, zoom } = useUserMapStore.getState();
    const names = visibleUsers.map((u) => u.name);
    expect(names).toContain("Alice Smith");
    expect(names).toContain("Bob Jones");
    expect(names).not.toContain("Carol Lee");
    expect(viewportCenter).toEqual({ lat: 45, lng: -35 });
    expect(zoom).toBe(4);
  });

  it("setSearchQuery filters visibleUsers by name", () => {
    useUserMapStore.getState().setUsers(mockUsers);
    useUserMapStore.getState().setSearchQuery("alice");

    const { visibleUsers } = useUserMapStore.getState();
    expect(visibleUsers).toHaveLength(1);
    expect(visibleUsers[0].name).toBe("Alice Smith");
  });

  it("combines bounds and search filters", () => {
    useUserMapStore.getState().setUsers(mockUsers);
    useUserMapStore.getState().syncViewport(
      { north: 60, south: 30, east: 10, west: -80 },
      { lat: 45, lng: -35 },
      4
    );
    useUserMapStore.getState().setSearchQuery("bob");

    const { visibleUsers } = useUserMapStore.getState();
    expect(visibleUsers).toHaveLength(1);
    expect(visibleUsers[0].name).toBe("Bob Jones");
  });

  it("selectAndCenter sets selectedUserId, viewportCenter, and zoom", () => {
    useUserMapStore.getState().setUsers(mockUsers);
    useUserMapStore.getState().selectAndCenter(mockUsers[1]);

    const { selectedUserId, viewportCenter, zoom } =
      useUserMapStore.getState();
    expect(selectedUserId).toBe(2);
    expect(viewportCenter).toEqual({ lat: 51, lng: -0.1 });
    expect(zoom).toBe(8);
  });

  it("setSelectedUser updates only selectedUserId", () => {
    useUserMapStore.getState().setSelectedUser(5);

    const { selectedUserId, zoom } = useUserMapStore.getState();
    expect(selectedUserId).toBe(5);
    expect(zoom).toBe(2);
  });

  it("visibleUsers returns all when bounds is null and query is empty", () => {
    useUserMapStore.getState().setUsers(mockUsers);

    expect(useUserMapStore.getState().visibleUsers).toHaveLength(3);
  });
});
