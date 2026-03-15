"use client";

import { useUserMapStore } from "@/store/userMapStore";
import { UsersGroupIcon } from "@/ui/icons";
import UserSearch from "./UserSearch";
import UserList from "./UserList";

export default function UserSidebar() {
  const visibleCount = useUserMapStore((s) => s.visibleUsers.length);
  const total = useUserMapStore((s) => s.allUsers.length);

  return (
    <aside className="flex h-full w-full flex-col border-r border-zinc-200/60 bg-white shadow-sm md:w-[340px] lg:w-[400px]">
      <header className="flex items-center justify-between px-5 py-4 border-b border-zinc-100 bg-gradient-to-r from-brand-600 to-brand-700">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
            <UsersGroupIcon width={14} height={14} strokeWidth={2.5} className="text-white" />
          </div>
          <h2 className="text-sm font-semibold text-white tracking-wide">Users</h2>
        </div>
        <span className="rounded-full bg-white/20 backdrop-blur-sm px-2.5 py-0.5 text-xs font-medium text-white tabular-nums">
          {visibleCount} / {total}
        </span>
      </header>
      <UserSearch />
      <UserList />
    </aside>
  );
}
