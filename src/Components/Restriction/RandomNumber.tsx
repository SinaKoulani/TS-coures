type RandomNumberType = {
  value: number;
};

type PositiveNumber = RandomNumberType & {
  isPositive: boolean;
  isNegetive?: never;
  isZero?: never;
};

type NegetiveNumber = RandomNumberType & {
  isNegetive: boolean;
  isPositive?: never;
  isZero?: never;
};

type ZeroNumber = RandomNumberType & {
  isZero: boolean;
  isNegetive?: never;
  isPositive?: never;
};

type RandomNumberProp = PositiveNumber | NegetiveNumber | ZeroNumber;

const RandomNumber = ({
  value,
  isPositive,
  isNegetive,
  isZero,
}: RandomNumberProp) => {
  return (
    <>
      {value} {isPositive && "isPositive"} {isNegetive && "IsNegetive"}{" "}
      {isZero && "isZero"}
    </>
  );
};

export default RandomNumber;
