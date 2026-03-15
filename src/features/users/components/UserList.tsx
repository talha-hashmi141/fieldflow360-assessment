"use client";

import { useCallback, useMemo, useEffect, type ReactElement } from "react";
import { List, useListRef } from "react-window";
import { useUserMapStore } from "@/store/userMapStore";
import { useVisibleUsers } from "../hooks/useVisibleUsers";
import { UserMinusIcon } from "@/ui/icons";
import UserListItem, { type UserListRowProps, type UserListItemProps } from "./UserListItem";
import type { User } from "../types/user";

const MemoizedRow = UserListItem as (props: UserListItemProps) => ReactElement | null;

const ROW_HEIGHT = 68;

export default function UserList() {
  const selectedUserId = useUserMapStore((s) => s.selectedUserId);
  const selectAndCenter = useUserMapStore((s) => s.selectAndCenter);
  const visibleUsers = useVisibleUsers();
  const listRef = useListRef(null);

  const handleSelect = useCallback(
    (user: User) => selectAndCenter(user),
    [selectAndCenter]
  );

  useEffect(() => {
    if (!selectedUserId || !listRef.current) return;
    const idx = visibleUsers.findIndex((u) => u.id === selectedUserId);
    if (idx >= 0) {
      listRef.current.scrollToRow({ index: idx, align: "smart" });
    }
  }, [selectedUserId, visibleUsers, listRef]);

  const rowProps: UserListRowProps = useMemo(
    () => ({ users: visibleUsers, selectedUserId, onSelect: handleSelect }),
    [visibleUsers, selectedUserId, handleSelect]
  );

  if (visibleUsers.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-8 gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100">
          <UserMinusIcon width={20} height={20} strokeWidth={1.5} className="text-zinc-400" />
        </div>
        <p className="text-sm font-medium text-zinc-500">No users found</p>
        <p className="text-xs text-zinc-400 text-center max-w-[200px]">
          Try adjusting the map view or clearing the search filter.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-hidden">
      <List<UserListRowProps>
        listRef={listRef}
        rowComponent={MemoizedRow}
        rowCount={visibleUsers.length}
        rowHeight={ROW_HEIGHT}
        rowProps={rowProps}
        overscanCount={10}
        role="list"
        aria-label="Users list"
        style={{ height: "100%" }}
      />
    </div>
  );
}
