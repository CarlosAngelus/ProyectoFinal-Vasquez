import { Link } from 'react-router-dom';

const Item = ({ product }) => {
  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="product-card">
        <Link to={`/item/${product.id}`}>
          <div className="product-image-container">
            <img 
              src={product.image} 
              alt={product.name} 
              className="product-image"
            />
          </div>
          <div className="product-info">
            <p className="product-category">{product.category}</p>
            <h3 className="product-name">{product.name}</h3>
            <p className="product-price">
              ${product.price ? product.price.toLocaleString() : '0'}
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Item;
