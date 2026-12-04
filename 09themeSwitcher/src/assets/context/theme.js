import { createContext, useContext } from "react";

export const ThemeContext = createContext({
  themeode: "Light",
  darkTheme: () => {},
  lightTheme: () => {},
});
export const Themeprovider = ThemeContext.Provider;
export default function useTheme() {
  return useContext(ThemeContext);
}
