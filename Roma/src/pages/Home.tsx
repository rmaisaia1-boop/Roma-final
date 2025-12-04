import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { dummyProducts } from '../data/dummyData';
import type { Product } from '../types';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import './Home.css';

const PRODUCTS_PER_PAGE = 20;

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isSearchMode, setIsSearchMode] = useState(false);

  useEffect(() => {
    const search = searchParams.get('search');
    if (search) {
      setSearchQuery(search);
      performSearch(search);
      setIsSearchMode(true);
    } else {
      loadInitialProducts();
      setIsSearchMode(false);
    }
  }, [searchParams]);

  const loadInitialProducts = () => {
    const products = dummyProducts.slice(0, PRODUCTS_PER_PAGE);
    setDisplayedProducts(products);
    setCurrentPage(1);
  };

  const performSearch = (query: string) => {
    const filtered = dummyProducts.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase())
    );
    setDisplayedProducts(filtered.slice(0, PRODUCTS_PER_PAGE));
    setCurrentPage(1);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setSearchParams({ search: searchQuery });
      performSearch(searchQuery);
      setIsSearchMode(true);
    }
  };

  const handleClear = () => {
    setSearchQuery('');
    setSearchParams({});
    loadInitialProducts();
    setIsSearchMode(false);
  };

  const handleLoadMore = () => {
    if (isSearchMode) {
      const filtered = dummyProducts.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      const nextPage = currentPage + 1;
      const startIndex = 0;
      const endIndex = nextPage * PRODUCTS_PER_PAGE;
      setDisplayedProducts(filtered.slice(startIndex, endIndex));
      setCurrentPage(nextPage);
    } else {
      const nextPage = currentPage + 1;
      const endIndex = nextPage * PRODUCTS_PER_PAGE;
      setDisplayedProducts(dummyProducts.slice(0, endIndex));
      setCurrentPage(nextPage);
    }
  };

  const hasMoreProducts = () => {
    if (isSearchMode) {
      const filtered = dummyProducts.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return displayedProducts.length < filtered.length;
    }
    return displayedProducts.length < dummyProducts.length;
  };

  return (
    <div className="home-container">
      <Header />
      <div className="home-content">
        <div className="search-section">
          <div className="search-box">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search books..."
              className="search-input"
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button
              onClick={handleSearch}
              disabled={!searchQuery.trim()}
              className="search-button"
            >
              Search
            </button>
            <button
              onClick={handleClear}
              disabled={!searchQuery.trim() && !searchParams.get('search')}
              className="clear-button"
            >
              Clear
            </button>
          </div>
        </div>

        <div className="products-grid">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {hasMoreProducts() && (
          <div className="load-more-section">
            <button onClick={handleLoadMore} className="load-more-button">
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;

