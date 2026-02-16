import type { OnlineRider } from "@/modules/delivery/types/delivery-board.types";

// Format time since update
export const getTimeSinceUpdate = (lastUpdate: string | null) => {
  if (!lastUpdate) return "Unknown";
  const diff = Date.now() - new Date(lastUpdate).getTime();
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
};

// Format shift duration
export const getShiftDuration = (startedAt: string | null) => {
  if (!startedAt) return "Unknown";
  const diff = Date.now() - new Date(startedAt).getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m`;
};

export const getRiderDisplayName = (rider: OnlineRider) => {
  if (rider.riderName) return rider.riderName;
  if (typeof rider.userId === "object" && rider.userId) {
    const user = rider.userId;
    if (user.firstName || user.lastName) {
      return `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
    }
    return user.email ?? "Unknown Rider";
  }
  return "Unknown Rider";
};
