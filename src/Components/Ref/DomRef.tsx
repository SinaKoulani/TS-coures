import { useEffect, useRef } from "react";

const Domref = () => {
  const domRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    domRef.current?.focus();
  }, []);
  return (
    <>
      <h2>DomRef</h2>
      <input type="text" ref={domRef} />
    </>
  );
};

export default Domref;
