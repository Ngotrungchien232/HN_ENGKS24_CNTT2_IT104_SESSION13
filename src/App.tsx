
// import './App.css'
// // import DetailPost from './components/DetailPost'
// // import ListPost from './components/ListPost'
// // import Children_Comp from './components/Children_Comp5'
// // import Parent_Comp from './components/Parent_Comp5'
// // import Children_Comp from './components/Children_Comp'
// // import Parent_Comp from './components/Parent_Comp'
// //import Exercise03 from './components/Exercise03'
// // import Exercise02 from './components/Exercise02'
// // import Exercises01 from './components/Exercises01'


// function App() {
  
//   return (
//     <>
//       {/* <Exercises01/> */}
//       {/* <Exercise02/> */}
//       {/* <Exercise03/> */}
//       {/* <Parent_Comp/>
//       <Children_Comp/> */}
//       {/* <Children_Comp5/>
//       <Parent_Comp/> */}
//       {/* <ListPost/>
//       <DetailPost/> */}
//     </>
//   )
// }

// export default App


import { Component } from "react";

type State = {
  theme: "light" | "dark";
  language: "english" | "vietnamese";
};

export default class App extends Component< State> {
  state: State = {
    theme: "light",
    language: "vietnamese",
  };

  render() {
    const { theme, language } = this.state;

    // Xác định style dựa theo theme
    const appStyle = {
      backgroundColor: theme === "light" ? "white" : "black",
      color: theme === "light" ? "black" : "white",
      padding: "20px",
      width: "400px",
      border: "1px solid gray",
      marginTop: "20px",
    };

    // Xác định text hiển thị
    const themeText = theme === "light" ? "Sáng" : "Tối";
    const languageText = language === "english" ? "English" : "Tiếng Việt";

    return (
      <div style={appStyle}>
        <h2>Nền: {themeText}</h2>
        <h2>Ngôn ngữ: {languageText}</h2>
      </div>
    );
  }
}

