import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ItemCount from './ItemCount';

const ItemDetail = ({ product }) => {
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = (quantity) => {
    addToCart(product, quantity);
    setAddedToCart(true);
  };

  const price = product.price || 0;
  const stock = product.stock || 0;

  return (
    <div className="row align-items-center">
      <div className="col-md-6">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} className="img-fluid" />
        </div>
      </div>
      
      <div className="col-md-6">
        <p className="text-uppercase text-muted mb-2">{product.category}</p>
        <h1 className="product-detail-title">{product.name}</h1>
        <p className="product-detail-description">{product.description}</p>
        
        <div className="product-detail-price my-4">
          <h3>${price.toLocaleString()}</h3>
        </div>

        {stock > 0 ? (
          <p className="stock-info">Stock disponible: {stock} unidades</p>
        ) : (
          <p className="stock-info text-danger">Producto sin stock</p>
        )}

        <div className="mt-4">
          {!addedToCart ? (
            <ItemCount 
              stock={stock} 
              initial={1} 
              onAdd={handleAddToCart} 
            />
          ) : (
            <div className="added-to-cart">
              <p className="text-success mb-3">✓ Producto agregado al carrito</p>
              <div className="d-flex gap-2">
                <Link to="/cart" className="btn btn-dark flex-fill">
                  Ir al carrito
                </Link>
                <Link to="/" className="btn btn-outline-dark flex-fill">
                  Seguir comprando
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;
