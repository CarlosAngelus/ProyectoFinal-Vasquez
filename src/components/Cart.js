import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';

const Cart = () => {
  const { cart, getTotalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container py-5">
        <div className="empty-cart">
          <h2>Tu carrito está vacío</h2>
          <p className="text-muted mb-4">Agrega productos para comenzar tu compra</p>
          <Link to="/" className="btn btn-dark">
            Explorar productos
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = getTotalPrice() || 0;

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-lg-8">
          <h2 className="mb-4">Carrito de compras</h2>
          
          {cart.map(item => (
            <CartItem key={item.id} item={item} />
          ))}

          <button 
            className="btn btn-outline-danger mt-3" 
            onClick={clearCart}
          >
            Vaciar carrito
          </button>
        </div>
        
        <div className="col-lg-4">
          <div className="cart-summary">
            <h4 className="mb-4">Resumen de compra</h4>
            
            <div className="d-flex justify-content-between mb-3">
              <span>Subtotal:</span>
              <span>${totalPrice.toLocaleString()}</span>
            </div>
            
            <div className="d-flex justify-content-between mb-3">
              <span>Envío:</span>
              <span>Gratis</span>
            </div>
            
            <hr />
            
            <div className="d-flex justify-content-between mb-4">
              <strong>Total:</strong>
              <strong>${totalPrice.toLocaleString()}</strong>
            </div>
            
            <Link to="/checkout" className="btn btn-dark w-100">
              Finalizar compra
            </Link>
            
            <Link to="/" className="btn btn-outline-dark w-100 mt-2">
              Continuar comprando
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
