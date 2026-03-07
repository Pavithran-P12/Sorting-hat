const STORAGE_KEY = 'sortingHatStats';

function getDefaultStats() {
  return { gryffindor: 0, slytherin: 0, ravenclaw: 0, hufflepuff: 0 };
}

export function getStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultStats();
    const parsed = JSON.parse(raw);
    // Validate structure
    const stats = getDefaultStats();
    for (const house of Object.keys(stats)) {
      stats[house] = typeof parsed[house] === 'number' ? parsed[house] : 0;
    }
    return stats;
  } catch {
    return getDefaultStats();
  }
}

export function recordSort(house) {
  const stats = getStats();
  if (house in stats) {
    stats[house] += 1;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  return stats;
}

export function getTotalSorts() {
  const stats = getStats();
  return Object.values(stats).reduce((sum, n) => sum + n, 0);
}
