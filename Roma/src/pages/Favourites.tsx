import { useState } from 'react';
import { dummyProducts } from '../data/dummyData';
import { useFavorites } from '../contexts/FavoritesContext';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import Modal from '../components/Modal';
import './Favourites.css';

const Favourites = () => {
  const { favorites, removeFavorite } = useFavorites();
  const [modalOpen, setModalOpen] = useState(false);
  const [productToRemove, setProductToRemove] = useState<number | null>(null);

  const favoriteProducts = dummyProducts.filter((product) =>
    favorites.includes(product.id)
  );

  const handleRemoveClick = (productId: number) => {
    setProductToRemove(productId);
    setModalOpen(true);
  };

  const handleConfirmRemove = () => {
    if (productToRemove !== null) {
      removeFavorite(productToRemove);
      setModalOpen(false);
      setProductToRemove(null);
    }
  };

  const handleCancelRemove = () => {
    setModalOpen(false);
    setProductToRemove(null);
  };

  const getProductName = (productId: number) => {
    const product = dummyProducts.find((p) => p.id === productId);
    return product?.name || 'this product';
  };

  return (
    <div className="favourites-container">
      <Header />
      <div className="favourites-content">
        <h1 className="favourites-title">My Favorites</h1>
        {favoriteProducts.length === 0 ? (
          <div className="empty-favourites">
            <p>You haven't added any favorites yet.</p>
          </div>
        ) : (
          <>
            <div className="favourites-grid">
              {favoriteProducts.map((product) => (
                <div key={product.id} className="favourite-item">
                  <ProductCard product={product} />
                  <button
                    onClick={() => handleRemoveClick(product.id)}
                    className="remove-favourite-button"
                  >
                    Remove from favorites
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <Modal
        isOpen={modalOpen}
        onClose={handleCancelRemove}
        onConfirm={handleConfirmRemove}
        title="Remove from Favorites"
        message={`Are you sure you want to remove "${getProductName(
          productToRemove || 0
        )}" from your favorites?`}
      />
    </div>
  );
};

export default Favourites;

