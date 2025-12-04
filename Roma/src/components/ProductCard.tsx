import { Link } from 'react-router-dom';
import type { Product } from '../types';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-year">Year: {product.year}</p>
        <p className="product-price">${product.price}</p>
        <Link to={`/product/${product.id}`} className="view-detail-link">
          View in detail
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;

