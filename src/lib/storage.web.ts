export const getItem = (key: string) => (typeof localStorage === 'undefined' ? null : localStorage.getItem(key));
export const setItem = (key: string, value: string) => {
  if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
};
