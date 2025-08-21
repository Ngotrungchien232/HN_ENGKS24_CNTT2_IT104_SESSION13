import React, { Component } from "react";

export default class Children_Comp extends Component<{ name: string }> {
  render() {
    return <h2>Con: {this.props.name}</h2>;
  }
}
