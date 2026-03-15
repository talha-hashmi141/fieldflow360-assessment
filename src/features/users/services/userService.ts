import type { User } from "../types/user";

const FIRST_NAMES = [
  "James", "Emma", "Liam", "Olivia", "Noah", "Ava", "Ethan", "Sophia",
  "Mason", "Isabella", "Lucas", "Mia", "Logan", "Charlotte", "Aiden",
  "Amelia", "Elijah", "Harper", "Oliver", "Evelyn", "Benjamin", "Abigail",
  "William", "Emily", "Alexander", "Luna", "Daniel", "Chloe", "Henry", "Ella",
];

const LAST_NAMES = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller",
  "Davis", "Rodriguez", "Martinez", "Wilson", "Anderson", "Taylor", "Thomas",
  "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White",
  "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson", "Walker",
];

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

export function generateUsers(count: number, startId = 1): User[] {
  const rand = seededRandom(42);

  return Array.from({ length: count }, (_, i) => {
    const first = FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)];
    const last = LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)];

    return {
      id: startId + i,
      name: `${first} ${last}`,
      lat: rand() * 140 - 60,
      lng: rand() * 340 - 170,
    };
  });
}
