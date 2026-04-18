# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


React Fragement
Fragments let u group a list of children without extra nodes to the DOM

React Props
props are the info that u pass to a jsx tag

<Product title="phone" price="30k"/>
<Product title="phone" price={40000}/>

export default function Product({title,price}){
    return(
        <div className="Product">
        <h4>{title}</h4>
        <p>{price}</p>
    )
}


Passing Arrays to Props
features={["fast","reliable"]}
features={{a:"fast",b:"reliable"}}


conditionals
adding elements on the basis of some condition

{price >= 10000 ? <p>Discount: 5%</p>: null}

{price >= 10000 && <p>Discount: 5%</p>}


State in React

the react is a build in react object that is used to contain data or info about the componet.
a component's state can change over time;whenever it changes,the component re-renders.