import Product from "./Product.jsx";

function ProductTab() {
//   let options = ["hi-tech", "durable", "fast"];
//   let options2 = { a: "hi-tech", b: "durable", c: "fast" };

let styles ={
    display: "flex",
    flexWrap:"wrap",
    justifyContent:"center",
    alignItems:"center"


}
  return (
    <div style={styles}>
        
      {/* <Product
        title="phone"
        price={30000}
        // features={options}
        // features2={options2}
      /> */}
      {/* <Product title="laptop" price={40000} features={["hi-tech","durable"]}/> */}
      {/* <Product title="laptop" price={40000} features={["hi-tech"]}/> */}
      {/* <Product title="pen" price={1} /> */}


      <Product title="Logitech MX Master"  idx={0}/>
      <Product title="Apple Pencil (2md Gen)" idx={1}/>
      <Product title="Zebronics Zeb-transformer" idx={2}/>
      <Product title="Petronics Toad 23" idx={3}/>
    </div>
  );
}

export default ProductTab;
