import { ItineraryItem, Dependency } from '@/types';

export function getMinutesBetween(startTimeIso: string, endTimeIso: string): number {
  const start = new Date(startTimeIso).getTime();
  const end = new Date(endTimeIso).getTime();
  return Math.round((end - start) / (1000 * 60));
}

export function addMinutesToIso(isoString: string, minutes: number): string {
  const date = new Date(isoString);
  date.setMinutes(date.getMinutes() + minutes);
  return date.toISOString();
}

export function formatTimeOnly(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  } catch {
    return isoString;
  }
}

export function formatDateWithDay(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return isoString;
  }
}

export function buildDependencyGraph(items: ItineraryItem[], explicitDeps: Dependency[]) {
  const itemMap = new Map<string, ItineraryItem>();
  items.forEach(item => itemMap.set(item.id, item));

  // Sort items chronologically
  const sortedItems = [...items].sort(
    (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
  );

  // Auto-connect items sequentially if no explicit dependencies defined
  const effectiveDependencies: Dependency[] = [...explicitDeps];
  if (effectiveDependencies.length === 0 && sortedItems.length > 1) {
    for (let i = 0; i < sortedItems.length - 1; i++) {
      effectiveDependencies.push({
        id: `auto-dep-${i}`,
        fromItemId: sortedItems[i].id,
        toItemId: sortedItems[i + 1].id,
        minBufferMinutes: 30,
        type: 'PREREQUISITE',
      });
    }
  }

  // Build adjacency list
  const outgoing = new Map<string, Dependency[]>();
  const incoming = new Map<string, Dependency[]>();

  items.forEach(item => {
    outgoing.set(item.id, []);
    incoming.set(item.id, []);
  });

  effectiveDependencies.forEach(dep => {
    if (outgoing.has(dep.fromItemId)) {
      outgoing.get(dep.fromItemId)!.push(dep);
    }
    if (incoming.has(dep.toItemId)) {
      incoming.get(dep.toItemId)!.push(dep);
    }
  });

  return {
    itemMap,
    sortedItems,
    dependencies: effectiveDependencies,
    outgoing,
    incoming,
  };
}
