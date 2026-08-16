type ButtonProps = {
  variant: "primary" | "secondary";
  children: string;
} & Omit<React.ComponentProps<"button">, "children">;

const CustomButton = ({ variant, children, ...rest }: ButtonProps) => {
  return (
    <>
      <button className={`class-with-${variant}`} {...rest}>
        <p>{children}</p>
      </button>
    </>
  );
};

export default CustomButton;
