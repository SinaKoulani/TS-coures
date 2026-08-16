import React from "react";

type buttonProps = {
  handleClick: (event: React.MouseEvent<HTMLButtonElement>, id: number) => void;
};

const ButtonComp = (props: buttonProps) => {
  return (
    <div>
      <button onClick={(event) => props.handleClick(event, 5)}>Click</button>
    </div>
  );
};

export default ButtonComp;
