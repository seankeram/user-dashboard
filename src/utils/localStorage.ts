import type { LocalUser } from "../types";

const LOCAL_USERS_KEY = "localUsers";
const THEME_KEY = "theme";

export const getLocalUsers = (): LocalUser[] => {
  try {
    const data = localStorage.getItem(LOCAL_USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveLocalUsers = (users: LocalUser[]): void => {
  try {
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
  } catch (error) {
    console.error("Failed to save local users:", error);
  }
};

export const getTheme = (): "light" | "dark" => {
  try {
    const theme = localStorage.getItem(THEME_KEY);
    return (theme as "light" | "dark") || "light";
  } catch {
    return "light";
  }
};

export const saveTheme = (theme: "light" | "dark"): void => {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error("Failed to save theme:", error);
  }
};
