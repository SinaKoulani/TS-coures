type headingProp = {
  children: string;
};

const Headig = (props: headingProp) => {
  return (
    <div>
      <h2>{props.children}</h2>
    </div>
  );
};

export default Headig;
