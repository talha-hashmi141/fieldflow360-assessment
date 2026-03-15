"use client";

import { Suspense } from "react";
import type { User } from "../types/user";
import { useInitializeUsers } from "../hooks/useInitializeUsers";
import UserSidebar from "./UserSidebar";
import LazyUserMap from "@/features/map/components/LazyUserMap";
import { MapSkeleton } from "@/ui/DashboardSkeleton";
import MapErrorBoundary from "@/ui/MapErrorBoundary";

interface DashboardProps {
  users: User[];
}

export default function Dashboard({ users }: DashboardProps) {
  useInitializeUsers(users);

  return (
    <div className="flex h-dvh w-full overflow-hidden flex-col md:flex-row">
      <div className="order-2 h-[50dvh] md:order-1 md:h-full">
        <UserSidebar />
      </div>
      <main className="order-1 flex-1 relative min-h-[50dvh] md:order-2">
        <MapErrorBoundary>
          <Suspense fallback={<MapSkeleton />}>
            <LazyUserMap />
          </Suspense>
        </MapErrorBoundary>
      </main>
    </div>
  );
}
