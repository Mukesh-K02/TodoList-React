import propTypes from "prop-types";
import { UserContext } from "../App";
import { use, useContext } from "react";

//default props are menyion using js default parameters
const ProductDetails = ({
  name = "Samsung",
  price = 2000,
  description = "12GB RAM/128GB",
}) => {
  /* receive the value through useContext attribute */
  let {user} = useContext(UserContext);

  console.log(user);

  return (
    <section>
      <article>
        {/* using the values received */}
        <h1>UserName : {user.uName}</h1>
        <h1>Email : {user.email}</h1>
      </article>
      <h3>{name}</h3>
      <p>{price}</p>
      <p>{description}</p>
    </section>
  );
};

export default ProductDetails;

ProductDetails.propTypes = {
  name: propTypes.string.isRequired,
  price: propTypes.number.isRequired,
  description: propTypes.string.isRequired,
};
