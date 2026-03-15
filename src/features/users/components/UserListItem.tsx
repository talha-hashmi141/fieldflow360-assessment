"use client";

import { memo, useCallback, type CSSProperties, type ReactElement } from "react";
import type { User } from "../types/user";
import { MapPinIcon } from "@/ui/icons";

export interface UserListRowProps {
  users: User[];
  selectedUserId: number | null;
  onSelect: (user: User) => void;
}

type InjectedProps = {
  ariaAttributes: {
    "aria-posinset": number;
    "aria-setsize": number;
    role: "listitem";
  };
  index: number;
  style: CSSProperties;
};

export type UserListItemProps = InjectedProps & UserListRowProps;

const AVATAR_COLORS = [
  "from-violet-500 to-purple-600",
  "from-sky-500 to-blue-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-rose-500 to-pink-600",
  "from-indigo-500 to-blue-600",
];

function UserListItemInner({
  ariaAttributes,
  index,
  style,
  users,
  selectedUserId,
  onSelect,
}: InjectedProps & UserListRowProps): ReactElement | null {
  const user = users[index];
  const isSelected = user.id === selectedUserId;
  const handleClick = useCallback(() => onSelect(users[index]), [onSelect, index, users]);
  const colorClass = AVATAR_COLORS[user.id % AVATAR_COLORS.length];

  return (
    <div {...ariaAttributes} style={style}>
      <button
        type="button"
        onClick={handleClick}
        aria-current={isSelected ? "true" : undefined}
        className={`group flex w-full h-full items-center gap-3 px-4 text-left cursor-pointer transition-all duration-150 ${
          isSelected
            ? "bg-brand-50 border-l-[3px] border-l-brand-500 shadow-[inset_0_0_0_1px] shadow-brand-100"
            : "border-l-[3px] border-l-transparent border-b border-b-zinc-100/80 hover:bg-zinc-50/80"
        }`}
      >
        <div
          className={`h-9 w-9 shrink-0 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-sm bg-gradient-to-br ${
            isSelected ? "ring-2 ring-brand-500 ring-offset-2" : ""
          } ${colorClass}`}
        >
          {user.name.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <p className={`truncate text-sm font-medium ${isSelected ? "text-brand-700" : "text-zinc-800"}`}>
            {user.name}
          </p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <MapPinIcon width={12} height={12} strokeWidth={2} className="text-zinc-300 shrink-0" />
            <p className="text-xs text-zinc-400 tabular-nums">
              {user.lat.toFixed(2)}, {user.lng.toFixed(2)}
            </p>
          </div>
        </div>
        {isSelected && (
          <div className="shrink-0 h-2 w-2 rounded-full bg-brand-500 shadow-[0_0_6px] shadow-brand-500/50" />
        )}
      </button>
    </div>
  );
}

const UserListItem = memo(UserListItemInner);
export default UserListItem;
