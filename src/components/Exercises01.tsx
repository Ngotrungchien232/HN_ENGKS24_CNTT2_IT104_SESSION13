import React, { Component } from "react";

export default class Exercises01 extends Component {
  // state là nơi lưu dữ liệu bên trong component
  state = {
    name: "Ngô Trung Chiến", 
  };

  render() {
    return (
      <div>
        
        <p>Họ và Tên: {this.state.name}</p>
      </div>
    );
  }
}
