import { Component, ReactNode } from "react";

type CounterProp = {
  message: string;
};

type CounterState = {
  count: number;
};

class Counter extends Component<CounterProp, CounterState> {
  state = { count: 0 };

  handleIncrement = () => {
    this.setState((prev) => ({ count: prev.count + 1 }));
  };

  render(): ReactNode {
    return (
      <>
        <button onClick={this.handleIncrement}>Increment</button>
        <p>{this.state.count}</p>
        <p>{this.props.message}</p>
      </>
    );
  }
}

export default Counter;
