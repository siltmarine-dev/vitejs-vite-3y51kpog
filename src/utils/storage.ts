// src/utils/storage.ts

/**
 * Get array data from localStorage by key.
 * Returns an empty array if no data exists.
 */
 export const getData = <T = any>(key: string): T[] => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.error(`Error getting data for key ${key}:`, err);
    return [];
  }
};

/**
 * Save array data to localStorage by key.
 */
export const saveData = <T = any>(key: string, data: T[]): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error(`Error saving data for key ${key}:`, err);
  }
};

/**
 * Add a new item to the list and save.
 */
export const addItem = <T = any>(key: string, item: T): void => {
  const data = getData<T>(key);
  const updated = [...data, item];
  saveData(key, updated);
};

/**
 * Update an item by ID.
 */
export const updateItem = <T extends { id: number }>(key: string, item: T): void => {
  const data = getData<T>(key);
  const updated = data.map((d) => (d.id === item.id ? item : d));
  saveData(key, updated);
};

/**
 * Delete an item by ID.
 */
export const deleteItem = <T extends { id: number }>(key: string, id: number): void => {
  const data = getData<T>(key);
  const updated = data.filter((d) => d.id !== id);
  saveData(key, updated);
};
