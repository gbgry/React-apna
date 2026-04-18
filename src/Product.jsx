import "./Product.css";
import Price from "./price";

// function Product(props){
//     console.log(props.title);
//     return(
//         <div className="Product">
//             {/* <h3>Product Title</h3> */}
//             <h3>{props.title}</h3>
//             <h5>Product Description</h5>
//         </div>
//     )
// }

//another way
// function Product({title,price = 1}){
//     return(
//         <div className="Product">

//             <h3>{title}</h3>
//             <h5>Price:{price}</h5>
//         </div>
//     )
// }

// export default Product;

//passing arrays to props
// function Product({ title, price, features = [], features2 }) {
//   // console.log(features);
// //   const list = features.map((feature) => <li>{feature}</li>);
//   return (
//     <div className="Product">
//       <h3>{title}</h3>
//       <h5>Price:{price}</h5>
//       {/* <p>{list}</p> */}
//       <ul>
//         {/* {features.map((feature, index) => (
//           <li key={index}>{feature}</li>
//         ))} */}
//       </ul>
//       {/* <p>{features2?.b}</p> */}
//     </div>
//   );
// }

// export default Product;

//conditional

// function Product({ title, price, features = [], features2 }) {
//   // console.log(features);
//   //   const list = features.map((feature) => <li>{feature}</li>);
//   if (price > 30000) {
//     return (
//       <div className="Product">
//         <h3>{title}</h3>
//         <h5>Price:{price}</h5>
//         <p>Discount of 5%</p>
//         {/* <p>{list}</p> */}
//         <ul>
//           {/* {features.map((feature, index) => (
//           <li key={index}>{feature}</li>
//         ))} */}
//         </ul>
//         {/* <p>{features2?.b}</p> */}
//       </div>
//     );
//   } else {
//     return (
//       <div className="Product">
//         <h3>{title}</h3>
//         <h5>Price:{price}</h5>
//         {/* <p>{list}</p> */}
//         <ul>
//           {/* {features.map((feature, index) => (
//           <li key={index}>{feature}</li>
//         ))} */}
//         </ul>
//         {/* <p>{features2?.b}</p> */}
//       </div>
//     );
//   }
// }

// or
// function Product({ title, price, features = [], features2 }) {
//   let isDiscount = price > 30000;
//   let styles = { backgroundColor: isDiscount ? "pink" : "" };
//   // console.log(features);
//   //   const list = features.map((feature) => <li>{feature}</li>);

//   // let isDiscount= price> 30000 ? "Discount of 5%" : "";
//   return (
//     // <div className="Product" style={styles}>
//     //   <h3>{title}</h3>
//     //   <h5>Price:{price}</h5>
//     //   {/* {price > 30000 ? <p>"Discount of 5%"</p> : <a href="/">Get Discount</a>}
//     //    */}
//     //   {isDiscount && <p>Discount of 5%</p>}
//     // </div>

//     <div className="Product">
//         <p>Title</p>
//         <p>Description</p>
//         <Price/>
//     </div>

//   );
// }

// export default Product;

//activity

function Product({ title, idx }) {
  let oldPrices = ["12,495", "11,900", "1,599", "599"];
  let newPrices = ["8,999", "9,199", "899", "278"];
  let description = [
    ["8,000 DPI","5 Programmable buttons"],
    ["intuitive surface","designed for ipad Pro"],
    ["designed for ipad Pro","intuitive surface"],
    ["wireless","optical orientation"],
  ];

  return (
    <div className="Product">
      <h4>{title}</h4>

      <p>{description[idx][0]}</p>
      <p>{description[idx][1]}</p>
      <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]} />
    </div>
  );
}

export default Product;
