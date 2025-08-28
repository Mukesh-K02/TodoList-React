import React from "react";
import ProductDetails from "./ProductDetails";

//destructuing prop received from parent
const ProductItem = ({ product }) => {
  return (
    <div>
      <h1>Displaying product Items</h1>

      {/* passing the prop to child */}
      <ProductDetails
        name={product.name}
        price={product.price}
        description={product.description}
      />
    </div>
  );
};

export default ProductItem;
