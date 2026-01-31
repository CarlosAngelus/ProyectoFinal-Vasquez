import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';
import ItemList from '../components/ItemList';
import Loader from '../components/Loader';

const ItemListContainer = ({ greeting }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);
    
    const fetchProducts = async () => {
      try {
        const productsRef = collection(db, 'products');
        let q;
        
        if (categoryId) {
          q = query(productsRef, where('category', '==', categoryId));
        } else {
          q = productsRef;
        }
        
        const querySnapshot = await getDocs(q);
        const productsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        setProducts(productsData);
      } catch (error) {
        console.error('Error al cargar productos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId]);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="container py-5">
      {greeting && <h2 className="text-center mb-4">{greeting}</h2>}
      {categoryId && (
        <h2 className="category-title mb-4">
          {categoryId.charAt(0).toUpperCase() + categoryId.slice(1)}
        </h2>
      )}
      {products.length === 0 ? (
        <div className="empty-message">
          <p>No hay productos disponibles en esta categoría</p>
        </div>
      ) : (
        <ItemList products={products} />
      )}
    </div>
  );
};

export default ItemListContainer;
