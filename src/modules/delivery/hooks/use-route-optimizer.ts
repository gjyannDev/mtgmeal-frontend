import { useCallback, useMemo } from "react";
import type { DeliveryTask } from "@/modules/delivery/types/delivery-board.types";

interface Coordinates {
  latitude: number;
  longitude: number;
}

/**
 * Haversine distance between two points in kilometers
 */
function haversineDistance(a: Coordinates, b: Coordinates): number {
  const R = 6371; // Earth's radius in km
  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);

  const sinLat = Math.sin(dLat / 2);
  const sinLon = Math.sin(dLon / 2);

  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.latitude)) * Math.cos(toRad(b.latitude)) * sinLon * sinLon;

  return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

/**
 * Extracts valid coordinates from a delivery task.
 * Returns null if coordinates are missing or incomplete.
 */
function getTaskCoordinates(task: DeliveryTask): Coordinates | null {
  if (task.coordinates?.latitude == null || task.coordinates?.longitude == null)
    return null;

  return {
    latitude: task.coordinates.latitude,
    longitude: task.coordinates.longitude,
  };
}

/**
 * Nearest Neighbor algorithm.
 *
 * Starting from a depot (or the centroid of all tasks if no depot is provided),
 * always picks the closest unvisited task next.
 *
 * Time complexity: O(n²) — fast enough for hundreds of stops.
 */
function nearestNeighborSort(
  tasks: DeliveryTask[],
  depot?: Coordinates,
): DeliveryTask[] {
  if (tasks.length <= 1) return tasks;

  // Only consider tasks with valid coordinates
  const validTasks = tasks.filter((t) => getTaskCoordinates(t) !== null);
  const invalidTasks = tasks.filter((t) => getTaskCoordinates(t) === null);

  if (validTasks.length === 0) return tasks;

  // Use depot or compute centroid as starting point
  const origin: Coordinates = depot ?? computeCentroid(validTasks);

  const unvisited = new Set(validTasks.map((_, i) => i));
  const ordered: DeliveryTask[] = [];
  let current = origin;

  while (unvisited.size > 0) {
    let nearestIdx = -1;
    let nearestDist = Infinity;

    for (const idx of unvisited) {
      const coords = getTaskCoordinates(validTasks[idx])!;
      const dist = haversineDistance(current, coords);

      if (dist < nearestDist) {
        nearestDist = dist;
        nearestIdx = idx;
      }
    }

    unvisited.delete(nearestIdx);
    ordered.push(validTasks[nearestIdx]);
    current = getTaskCoordinates(validTasks[nearestIdx])!;
  }

  // Append tasks without coordinates at the end
  return [...ordered, ...invalidTasks];
}

/**
 * Computes the geographic centroid (average lat/lng) of tasks.
 */
function computeCentroid(tasks: DeliveryTask[]): Coordinates {
  let totalLat = 0;
  let totalLng = 0;
  let count = 0;

  for (const task of tasks) {
    const coords = getTaskCoordinates(task);
    if (coords) {
      totalLat += coords.latitude;
      totalLng += coords.longitude;
      count++;
    }
  }

  return {
    latitude: totalLat / count,
    longitude: totalLng / count,
  };
}

/**
 * Calculates the total route distance for an ordered list of tasks.
 */
function calculateTotalDistance(tasks: DeliveryTask[]): number {
  let distance = 0;

  for (let i = 0; i < tasks.length - 1; i++) {
    const a = getTaskCoordinates(tasks[i]);
    const b = getTaskCoordinates(tasks[i + 1]);
    if (a && b) distance += haversineDistance(a, b);
  }

  return distance;
}

// ─── Hook ──────────────────────────────────────────────────────────

interface UseRouteOptimizerProps {
  tasks: DeliveryTask[];
  depot?: Coordinates;
}

interface UseRouteOptimizerReturn {
  /** Run Nearest Neighbor and return optimized tasks with updated routeSequence */
  optimizeRoute: () => DeliveryTask[];
  /** Whether there are enough tasks to optimize */
  canOptimize: boolean;
  /** Current total distance (km) before/after optimization */
  currentDistance: number;
}

export function useRouteOptimizer({
  tasks,
  depot,
}: UseRouteOptimizerProps): UseRouteOptimizerReturn {
  const canOptimize = useMemo(
    () =>
      tasks.filter(
        (t) =>
          t.coordinates?.latitude != null && t.coordinates?.longitude != null,
      ).length >= 2,
    [tasks],
  );

  const currentDistance = useMemo(() => calculateTotalDistance(tasks), [tasks]);

  const optimizeRoute = useCallback((): DeliveryTask[] => {
    const sorted = nearestNeighborSort(tasks, depot);

    // Assign sequential routeSequence starting from 1
    return sorted.map((task, index) => ({
      ...task,
      routeSequence: index + 1,
    }));
  }, [tasks, depot]);

  return { optimizeRoute, canOptimize, currentDistance };
}
