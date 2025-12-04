import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <header className="header">
      <nav className="header-nav">
        <div className="header-links">
          <Link to="/home" className="nav-link">
            Homepage
          </Link>
          <Link to="/favourites" className="nav-link">
            Favorites
          </Link>
        </div>
        <div className="header-user">
          <span className="username">{user.username}</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;

