import React, { useState } from 'react'
import ProductItem from './ProductItem';

//object creation
const Shop = () => {

    let [product, setProduct] = useState({
      name: "iPhone7",
      price: 10000,
      description: "8GB RAM/128GB",
    });

  return (
    <div>
        <h1>Welcome to my Shop!</h1>
        {/* -->passing the object to child */}
        <ProductItem product = {product}/>
    </div>
  )
}

export default Shop
