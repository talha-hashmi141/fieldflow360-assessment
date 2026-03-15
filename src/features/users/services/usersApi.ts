import type { User } from "../types/user";
import { generateUsers } from "./userService";

interface JsonPlaceholderUser {
  id: number;
  name: string;
  address: {
    geo: {
      lat: string;
      lng: string;
    };
  };
}

const GENERATED_COUNT = 1990;

function mapApiUser(raw: JsonPlaceholderUser): User {
  return {
    id: raw.id,
    name: raw.name,
    lat: parseFloat(raw.address.geo.lat),
    lng: parseFloat(raw.address.geo.lng),
  };
}

export async function fetchUsersFromApi(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch users: ${res.status}`);
  }

  const raw: JsonPlaceholderUser[] = await res.json();
  const apiUsers = raw.map(mapApiUser);

  // Generate additional users to simulate a large dataset (2000 total)
  const generated = generateUsers(GENERATED_COUNT, apiUsers.length + 1);

  return [...apiUsers, ...generated];
}
