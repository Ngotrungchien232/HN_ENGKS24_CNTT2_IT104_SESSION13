import React, { Component } from "react";

type Product = {
  id: number;
  name: string;
  price: string;
  quantity: number;
};

export default class Children_Comp extends Component<{ product: Product }> {
  render() {
    const { id, name, price, quantity } = this.props.product;
    return (
      <div>
        <h2>Dữ liệu trong component con</h2>
        <p>Id: {id}</p>
        <p>Product name: {name}</p>
        <p>Price: {price}</p>
        <p>Quantity: {quantity}</p>
      </div>
    );
  }
}
