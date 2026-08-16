import { useReducer } from "react";

type counterState = {
  count: number;
};

type UpdateAction = {
  type: "increment" | "decrement";
  payLoad: number;
};

type ResetAction = {
  type: "reset";
};

type counterAction = UpdateAction | ResetAction;

const initialState = { count: 0 };

function reducer(state: counterState, action: counterAction) {
  switch (action.type) {
    case "increment":
      return { count: state.count + action.payLoad };
    case "decrement":
      return { count: state.count - action.payLoad };
    default:
      return state;
  }
}

const Counter = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      Count {state.count}
      <button
        onClick={() => {
          dispatch({ type: "increment", payLoad: 10 });
        }}
      >
        Increment 10
      </button>
      <button
        onClick={() => {
          dispatch({ type: "decrement", payLoad: 10 });
        }}
      >
        Decrement 10
      </button>
    </>
  );
};

export default Counter;
