import React from "react";
import "./counter.css";

export class CounterClass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };
  }

  updateCounter(type) {
    if (type === "add") {
      this.setState((prevState) => ({
        count: prevState.count + 1,
      }));
    } else {
      this.setState((prevState) => ({
        count: prevState.count - 1,
      }));
    }
  }

  render() {
    return (
      <div className="counterLayout">
        <h2>Counter Class Component</h2>

        <p>
          Counter Value: {this.state.count}
        </p>

        <div className="buttonLayout">
          <button
            className="green"
            onClick={() => this.updateCounter("add")}
          >
            Add
          </button>

          <button
            className="red"
            onClick={() => this.updateCounter("minus")}
          >
            Minus
          </button>
        </div>
      </div>
    );
  }
}