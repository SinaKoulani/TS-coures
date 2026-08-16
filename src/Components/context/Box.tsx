import { useContext } from "react";
import { ThemeContextCreated } from "./ThemeContext";


const Box = () => {
  const FinalTheme = useContext(ThemeContextCreated);
  return (
    <>
      <h2
        style={{
          background: FinalTheme.primary.main,
          color: FinalTheme.primary.text,
        }}
      >
        Box
      </h2>
    </>
  );
};

export default Box;
