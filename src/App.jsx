import "./App.css";
// import Title from "./Title.jsx";
import Product from "./Product.jsx";
import ProductTab from "./ProductTab.jsx";
// import MsgBox from "./MsgBox.jsx";

// function Description() {
//   return <h1>I am the Description! </h1>;
// }

function App() {
  // return (
  //   <>
  //     {/* <Title /> */}
  //     {/* <Description /> */}
  //     {/* <Title /> */}
  //     {/* <Description /> */}
  //     {/* <Title /> */}
  //     {/* <Product />
  //     <Product />
  //     <Product /> */}
  //   </>
  // );

  return (
    <>
      {/* <MsgBox userName="shradha" textColor="yellow" />
      <MsgBox userName="apnacollege" textColor="blue" />
      <MsgBox userName="aman" textColor="green" /> */}
      <h2>Blockbuster Deals | Shop Now</h2>
      <ProductTab />
    </>
  );
}

export default App;
