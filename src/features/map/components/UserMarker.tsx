"use client";

import { memo, useCallback } from "react";
import { Marker } from "react-map-gl/mapbox";
import type { User } from "@/features/users/types/user";

interface UserMarkerProps {
  user: User;
  isSelected: boolean;
  onSelect: (user: User) => void;
}

function UserMarkerInner({ user, isSelected, onSelect }: UserMarkerProps) {
  const handleClick = useCallback(() => onSelect(user), [onSelect, user]);

  return (
    <Marker latitude={user.lat} longitude={user.lng} onClick={handleClick}>
      {isSelected ? (
        <div className="relative cursor-pointer" title={user.name}>
          <div className="absolute -inset-2 rounded-full animate-marker-pulse" />
          <div className="relative h-5 w-5 rounded-full border-[2.5px] border-white bg-brand-500 shadow-lg shadow-brand-500/40" />
        </div>
      ) : (
        <div
          className="h-3 w-3 rounded-full border-2 border-white bg-brand-500/70 shadow-sm cursor-pointer transition-transform hover:scale-125"
          title={user.name}
        />
      )}
    </Marker>
  );
}

const UserMarker = memo(UserMarkerInner);
export default UserMarker;
