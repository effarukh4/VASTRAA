import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FiHeart, FiShoppingBag, FiMenu, FiX } from 'react-icons/fi';
import { selectActiveCategory, setCategory } from '../../features/products/productsSlice';
import { selectCartCount, openCart } from '../../features/cart/cartSlice';
import { useWishlistList } from '../../context/WishlistContext';

const CATEGORIES = ['Women', 'Men', 'Accessories'];

export default function Navbar({ onOpenWishlist }) {
  const dispatch = useDispatch();
  const activeCategory = useSelector(selectActiveCategory);
  const cartCount = useSelector(selectCartCount);
  const wishlist = useWishlistList();
  const [mobileOpen, setMobileOpen] = useState(false);

  const pickCategory = (cat) => {
    dispatch(setCategory(cat));
    setMobileOpen(false);
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
    <div className="announce">Free shipping on orders over Rs. 5,000 · Handpicked, made-to-order pieces</div>
      
      <header className="navbar">
        <div className="navbar-inner" style={{ position: 'relative' }}>
          <a className="brand" href="#top">
            Vastr<em>aa</em>
          </a>

          <button className="mobile-toggle" onClick={() => setMobileOpen((o) => !o)} aria-label="Toggle menu">
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>

          <nav className={`nav-categories ${mobileOpen ? 'mobile-open' : ''}`}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={activeCategory === cat ? 'active' : ''}
                onClick={() => pickCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </nav>

          <div className="nav-icons">
            <button className="icon-btn" onClick={onOpenWishlist} aria-label="Wishlist">
              <FiHeart />
              {wishlist.length > 0 && <span className="icon-badge">{wishlist.length}</span>}
            </button>
            <button className="icon-btn" onClick={() => dispatch(openCart())} aria-label="Cart">
              <FiShoppingBag />
              {cartCount > 0 && <span className="icon-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
