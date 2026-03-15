"use client";

import { useState } from "react";
import { useUserMapStore } from "@/store/userMapStore";
import { useDebouncedCallback } from "@/hooks/useDebouncedCallback";
import { SearchIcon, XIcon } from "@/ui/icons";
import Input from "@/ui/Input";

export default function UserSearch() {
  const setSearchQuery = useUserMapStore((s) => s.setSearchQuery);
  const [local, setLocal] = useState("");

  const debouncedSet = useDebouncedCallback(
    (value: string) => setSearchQuery(value),
    300
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocal(e.target.value);
    debouncedSet(e.target.value);
  };

  const handleClear = () => {
    setLocal("");
    setSearchQuery("");
  };

  return (
    <div className="px-3 py-3 border-b border-zinc-100 bg-zinc-50/50">
      <div className="relative">
        <SearchIcon
          width={16} height={16} strokeWidth={2}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none z-10"
        />
        <Input
          id="user-search"
          type="text"
          placeholder="Search users by name..."
          value={local}
          onChange={handleChange}
          aria-label="Search users"
          className="w-full pl-9 pr-8 shadow-sm"
        />
        {local && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full text-zinc-400 hover:text-zinc-600 hover:bg-zinc-200/60 transition-colors cursor-pointer"
          >
            <XIcon width={14} height={14} strokeWidth={2} />
          </button>
        )}
      </div>
    </div>
  );
}
