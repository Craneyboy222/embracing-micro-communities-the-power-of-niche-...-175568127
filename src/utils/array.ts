export const removeDuplicates = <T>(array: T[]): T[] => {
  return Array.from(new Set(array));
};

export const flattenArray = <T>(arrays: T[][]): T[] => {
  return arrays.reduce((acc, val) => acc.concat(val), []);
};