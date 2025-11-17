// navigation.ts
import type { NavigateFunction } from "react-router-dom";

export let navigate: NavigateFunction = () => {
  throw new Error("navigate() was used before being initialized.");
};

export const setNavigate = (fn: NavigateFunction) => {
  navigate = fn;
};
