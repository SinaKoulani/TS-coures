import React from "react";

type CustomInputProp = React.ComponentProps<"input">;

const CustomInput = (props: CustomInputProp) => {
  return (
    <>
      <input type="text" {...props} />
    </>
  );
};

export default CustomInput;
