"use client";

import { useUserMapStore } from "@/store/userMapStore";

export function useVisibleUsers() {
  return useUserMapStore((s) => s.visibleUsers);
}
