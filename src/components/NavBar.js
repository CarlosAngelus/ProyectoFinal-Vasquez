import { Link } from 'react-router-dom';
import CartWidget from './CartWidget';

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom">
      <div className="container">
        <Link to="/" className="navbar-brand">
          <span className="brand-text">K·BEAUTY</span>
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link to="/" className="nav-link">Todos</Link>
            </li>
            <li className="nav-item">
              <Link to="/category/skincare" className="nav-link">Skincare</Link>
            </li>
            <li className="nav-item">
              <Link to="/category/makeup" className="nav-link">Makeup</Link>
            </li>
            <li className="nav-item">
              <Link to="/category/suncare" className="nav-link">Suncare</Link>
            </li>
            <li className="nav-item ms-3">
              <CartWidget />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
