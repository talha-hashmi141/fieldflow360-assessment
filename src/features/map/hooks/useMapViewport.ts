"use client";

import { useRef } from "react";
import type { MapRef } from "react-map-gl/mapbox";
import { useUserMapStore } from "@/store/userMapStore";
import { useDebouncedCallback } from "@/hooks/useDebouncedCallback";

export function useMapViewport() {
  const syncViewport = useUserMapStore((s) => s.syncViewport);
  const mapRef = useRef<MapRef>(null);

  const syncBounds = useDebouncedCallback(() => {
    const map = mapRef.current;
    if (!map) return;

    const b = map.getBounds();
    if (!b) return;

    const center = map.getCenter();
    syncViewport(
      {
        north: b.getNorth(),
        south: b.getSouth(),
        east: b.getEast(),
        west: b.getWest(),
      },
      { lat: center.lat, lng: center.lng },
      map.getZoom()
    );
  }, 150);

  return { mapRef, syncBounds };
}
