type statusProp = {
  status: "loading" | "success" | "error";
};

const Status = (props: statusProp) => {
  let message: string = "";
  if (props.status === "success") {
    message = "Successfull.";
  } else if (props.status === "loading") {
    message = "Loading...";
  } else if (props.status === "error") {
    message = "error";
  }
  return <div>{message}</div>;
};

export default Status;
