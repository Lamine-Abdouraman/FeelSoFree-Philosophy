import Storage from 'expo-sqlite/kv-store';

export const getItem = (key: string) => Storage.getItemSync(key);
export const setItem = (key: string, value: string) => Storage.setItemSync(key, value);
