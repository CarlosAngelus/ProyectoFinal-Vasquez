import { useState } from 'react';

const ItemCount = ({ stock, initial = 1, onAdd }) => {
  const [count, setCount] = useState(initial);

  const increment = () => {
    if (count < stock) {
      setCount(count + 1);
    }
  };

  const decrement = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  const handleAdd = () => {
    if (stock > 0) {
      onAdd(count);
    }
  };

  return (
    <div className="item-count">
      <div className="quantity-selector">
        <button 
          className="btn btn-outline-secondary" 
          onClick={decrement}
          disabled={count <= 1}
        >
          −
        </button>
        <span className="quantity-display">{count}</span>
        <button 
          className="btn btn-outline-secondary" 
          onClick={increment}
          disabled={count >= stock}
        >
          +
        </button>
      </div>
      <button 
        className="btn btn-dark w-100 mt-3" 
        onClick={handleAdd}
        disabled={stock === 0}
      >
        {stock === 0 ? 'Sin stock' : 'Agregar al carrito'}
      </button>
    </div>
  );
};

export default ItemCount;
