import React, { Component } from "react";
import Children_Comp from "./Children_Comp5";

export default class Parent_Comp extends Component {
  state = {
    product: {
      id: 1,
      name: "Bưởi ba roi",
      price: "12.000 đ",
      quantity: 6,
    },
  };

  render() {
    return (
      <div>
        <h2>Dữ liệu trong component cha</h2>
        <Children_Comp product={this.state.product} />
      </div>
    );
  }
}
