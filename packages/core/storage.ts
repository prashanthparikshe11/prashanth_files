import * as SecureStore from "expo-secure-store";

const TOKEN_KEY = "mitra_token";

export const storage = {
  getToken: async () => SecureStore.getItemAsync(TOKEN_KEY),
  setToken: async (token: string) => SecureStore.setItemAsync(TOKEN_KEY, token),
  clearToken: async () => SecureStore.deleteItemAsync(TOKEN_KEY),
};
