
import { Link } from "react-router-dom";
import {useCart} from "../context/CartContext";

function ProductCard({product}){
  const {addToCart, cartItems} = useCart();
  const productInCart = cartItems.find((item) => item.id === product.id);

  const quantity = productInCart?.quantity || 0;
  
  return(
    <div className="product-card" >
              <img src={product.image} className="product-card-image"/>
              <div className="product-card-content">
                <h3 className="product-card-name">{product.name}</h3>
                <p className="product-card-price">${product.price}</p>
                <div className="product-card-actions">
                  <Link className="btn btn-secondary" to={`/products/${product.id}`}>
                   View Details
                  </Link>
                  <button className="btn btn-primary" onClick={() => addToCart(product.id)}>
                    {quantity > 0 ? `In Cart (${quantity})` : "Add to Cart"}
                  </button>
                </div>
              </div>
            </div>
  );
}

export default ProductCard;