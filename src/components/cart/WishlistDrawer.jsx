import { FiX } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../features/cart/cartSlice';
import { useWishlist, useWishlistList } from '../../context/WishlistContext';
import { imageUrlFor } from '../../data/catalogApi';

export default function WishlistDrawer({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const { removeFromWishlist } = useWishlist();
  const items = useWishlistList();

  const moveToBag = (product) => {
    dispatch(addToCart(product));
    removeFromWishlist(product.id);
  };

  return (
    <>
      <div className={`drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <aside className={`drawer ${isOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h3>Your Wishlist</h3>
          <button className="drawer-close" onClick={onClose} aria-label="Close wishlist">
            <FiX />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="drawer-empty">Nothing saved yet — tap the heart on any piece you love.</div>
          ) : (
            items.map((item) => (
              <div className="wish-row" key={item.id}>
                <div className="thumb">
                  <img src={imageUrlFor(item.image)} alt={item.name} />
                </div>
                <div>
                  <div className="name">{item.name}</div>
                  <div className="price">Rs. {item.price.toLocaleString('en-PK')}</div>
                  
                </div>
                <div className="wish-actions">
                  <button className="small-btn" onClick={() => moveToBag(item)}>
                    Add to Bag
                  </button>
                  <button className="remove-link" onClick={() => removeFromWishlist(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  );
}
