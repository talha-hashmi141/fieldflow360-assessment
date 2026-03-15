"use client";

import { useRef } from "react";
import type { User } from "../types/user";
import { useUserMapStore } from "@/store/userMapStore";

/**
 * Synchronously hydrates the Zustand store on first render to prevent
 * a flash of empty content. Safe because Zustand state is external to
 * React — mutating it during render does not violate rules of hooks.
 * The ref guard ensures it runs exactly once across strict-mode double renders.
 */
export function useInitializeUsers(users: User[]) {
  const initialized = useRef(false);

  if (!initialized.current) {
    initialized.current = true;
    useUserMapStore.getState().setUsers(users);
  }
}
