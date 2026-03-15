"use client";

import { useCallback, useEffect, useRef } from "react";
import Map from "react-map-gl/mapbox";
import "mapbox-gl/dist/mapbox-gl.css";
import { useUserMapStore } from "@/store/userMapStore";
import { useVisibleUsers } from "@/features/users/hooks/useVisibleUsers";
import { useMapViewport } from "../hooks/useMapViewport";
import { MapIcon } from "@/ui/icons";
import UserMarker from "./UserMarker";
import type { User } from "@/features/users/types/user";

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "";

export default function UserMap() {
  const selectedUserId = useUserMapStore((s) => s.selectedUserId);
  const selectAndCenter = useUserMapStore((s) => s.selectAndCenter);
  const visibleUsers = useVisibleUsers();
  const { mapRef, syncBounds } = useMapViewport();
  const prevSelectedId = useRef<number | null>(null);

  useEffect(() => {
    if (selectedUserId === prevSelectedId.current) return;
    prevSelectedId.current = selectedUserId;

    const map = mapRef.current;
    if (!map || !selectedUserId) return;

    const { viewportCenter, zoom } = useUserMapStore.getState();
    map.flyTo({ center: [viewportCenter.lng, viewportCenter.lat], zoom });
  }, [selectedUserId, mapRef]);

  const handleSelect = useCallback(
    (user: User) => selectAndCenter(user),
    [selectAndCenter]
  );

  if (!MAPBOX_TOKEN) {
    return (
      <div className="flex h-full items-center justify-center bg-gradient-to-br from-zinc-50 to-zinc-100 p-8">
        <div className="flex flex-col items-center gap-4 max-w-xs text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm border border-zinc-200/60">
            <MapIcon width={28} height={28} strokeWidth={1.5} className="text-zinc-400" />
          </div>
          <div>
            <h3 className="font-semibold text-zinc-800">Map unavailable</h3>
            <p className="text-sm text-zinc-500 mt-1.5 leading-relaxed">
              Add your Mapbox token to <code className="rounded bg-zinc-200/60 px-1.5 py-0.5 text-xs font-mono text-zinc-600">.env.local</code> to enable the map.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Map
      ref={mapRef}
      mapboxAccessToken={MAPBOX_TOKEN}
      initialViewState={{ latitude: 20, longitude: 0, zoom: 3.5 }}
      style={{ width: "100%", height: "100%" }}
      mapStyle="mapbox://styles/mapbox/light-v11"
      onMoveEnd={syncBounds}
      onLoad={syncBounds}
      reuseMaps
    >
      {visibleUsers.map((user) => (
        <UserMarker
          key={user.id}
          user={user}
          isSelected={user.id === selectedUserId}
          onSelect={handleSelect}
        />
      ))}
    </Map>
  );
}
