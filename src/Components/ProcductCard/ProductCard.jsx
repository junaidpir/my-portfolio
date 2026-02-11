import React from "react";
import "./ProductCard.css";

const ProductCard = ({ data }) => {
    
       
    
  
  return (
    <div className="pro-container">
      
       {
        data.map((e, i) => (
        <div className="product-container" key={e.id}>
          <span>{i+1}</span>
          <img src={e.image} alt="loading" />
          <h2>{e.title}</h2>
          <h3>$ {e.price}</h3>
          <button>Add to cart</button>
        </div>
        ))
    }

    </div>
  );
};

export default ProductCard;
