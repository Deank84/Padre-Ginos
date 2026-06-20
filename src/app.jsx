import React from 'react'
import { createRoot } from "react-dom/client";
import Pizza from "../Pizza";

const App = () => {
    return (
      <div>
        <h1>Padre Gino's - Order now</h1> 
        <Pizza name="Pepperoni" description="pep cheese n stuff" />
        <Pizza name="Hawaiian" description="ham, pineapple and stuff" />
        <Pizza name="Pineapple" description="french fries, and stuff" />
      </div>
    )
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);




