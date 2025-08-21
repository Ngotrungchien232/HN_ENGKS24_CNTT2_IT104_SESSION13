import React, { Component } from 'react'


export default class Exercise02 extends Component {
     state = {
        id: "1",
        name: "Nguyễn Văn Sơn",
        day: "20/12/2023",
        address: "Thanh Xuân, Hà Nội",
    };
  render() {
   
    const {id} = this.state;
    const {name} = this.state;
    const {day} = this.state;
    const {address} = this.state;
    return (
      <div>
        <h1>Thông tin cá nhân </h1>
        <p>ID: {id}</p>
        <p>Tên: {name}</p>
        <p>Ngày tháng năm sinh: {day}</p>
        <p>Địa chỉ: {address}</p>
      </div>
    )
  }
}
