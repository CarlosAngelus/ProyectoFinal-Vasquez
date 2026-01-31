import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrease = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  const price = item.price || 0;
  const quantity = item.quantity || 0;

  return (
    <div className="cart-item">
      <div className="row align-items-center">
        <div className="col-md-2">
          <img src={item.image} alt={item.name} className="img-fluid" />
        </div>
        
        <div className="col-md-4">
          <h5>{item.name}</h5>
          <p className="text-muted">{item.category}</p>
        </div>
        
        <div className="col-md-2">
          <p className="mb-0">${price.toLocaleString()}</p>
        </div>
        
        <div className="col-md-2">
          <div className="quantity-controls">
            <button 
              className="btn btn-sm btn-outline-secondary" 
              onClick={handleDecrease}
            >
              −
            </button>
            <span className="mx-3">{quantity}</span>
            <button 
              className="btn btn-sm btn-outline-secondary" 
              onClick={handleIncrease}
            >
              +
            </button>
          </div>
        </div>
        
        <div className="col-md-2 text-end">
          <p className="mb-2 fw-bold">
            ${(price * quantity).toLocaleString()}
          </p>
          <button 
            className="btn btn-sm btn-link text-danger" 
            onClick={handleRemove}
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
