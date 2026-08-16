type HorizentalType = "left" | "center" | "right";
type VerticalType = "top" | "center" | "bottom";
type ToastProps = {
  position:
    | Exclude<`${HorizentalType}-${VerticalType}`, "center-center">
    | "center";
};

const Toast = ({ position }: ToastProps) => {
  return (
    <>
      <div>Toast notification Position - {position}</div>
    </>
  );
};

export default Toast;
