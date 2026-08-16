import { createContext } from "react";
import Theme from "./Theme";

type ThemeContextType = {
  children: React.ReactNode;
};

export const ThemeContextCreated = createContext(Theme);

const ThemeContext = ({ children }: ThemeContextType) => {
  return (
    <>
      <ThemeContextCreated value={Theme}>{children}</ThemeContextCreated>
    </>
  );
};

export default ThemeContext;
