import { useParams, useNavigate } from 'react-router-dom';
import { dummyProducts } from '../data/dummyData';
import { useFavorites } from '../contexts/FavoritesContext';
import Header from '../components/Header';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const product = dummyProducts.find((p) => p.id === parseInt(id || '0'));

  if (!product) {
    return (
      <div className="product-detail-container">
        <Header />
        <div className="product-detail-content">
          <div className="error-message">Product not found</div>
          <button onClick={() => navigate('/home')} className="back-button">
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  const favorite = isFavorite(product.id);

  const handleFavoriteToggle = () => {
    if (favorite) {
      removeFavorite(product.id);
    } else {
      addFavorite(product.id);
    }
  };

  return (
    <div className="product-detail-container">
      <Header />
      <div className="product-detail-content">
        <div className="product-detail-grid">
          <div className="product-detail-image">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="product-detail-info">
            <h1 className="product-detail-name">{product.name}</h1>
            <div className="product-detail-meta">
              <p className="product-detail-year">Year: {product.year}</p>
              <p className="product-detail-price">${product.price}</p>
            </div>
            <div className="product-detail-details">
              <p>
                <strong>Author:</strong> {product.author}
              </p>
              <p>
                <strong>Genre:</strong> {product.genre}
              </p>
              <p>
                <strong>Pages:</strong> {product.pages}
              </p>
              <p>
                <strong>Language:</strong> {product.language}
              </p>
            </div>
            <div className="product-detail-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>
            <button
              onClick={handleFavoriteToggle}
              className={`favorite-button ${favorite ? 'favorite-active' : ''}`}
            >
              {favorite ? 'Remove from favorites' : 'Add to favorites'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

