import { useDispatch } from 'react-redux';
import { FiHeart } from 'react-icons/fi';
import { addToCart } from '../../features/cart/cartSlice';
import { useWishlist, useIsWishlisted } from '../../context/WishlistContext';
import { imageUrlFor } from '../../data/catalogApi';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const { toggleWishlist } = useWishlist();
  const wishlisted = useIsWishlisted(product.id);

  return (
    <div className="product-card">
      <div className="thumb">
        <img src={imageUrlFor(product.image)} alt={product.name} loading="lazy" />
        <button
          className={`wish-btn ${wishlisted ? 'active' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wishlisted}
        >
          <FiHeart fill={wishlisted ? 'currentColor' : 'none'} />
        </button>
        <button className="quick-add" onClick={() => dispatch(addToCart(product))}>
          Add to Bag
        </button>
      </div>
      <div className="product-info">
        <span className="fabric">{product.fabric}</span>
        <div className="name">{product.name}</div>
        <div className="price">Rs. {product.price.toLocaleString('en-PK')}</div>
        
      </div>
    </div>
  );
}
