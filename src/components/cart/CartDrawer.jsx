import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiX } from 'react-icons/fi';
import {
  selectCartItems,
  selectCartIsOpen,
  selectCartTotal,
  closeCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} from '../../features/cart/cartSlice';
import { imageUrlFor } from '../../data/catalogApi';

export default function CartDrawer() {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectCartIsOpen);
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const [placed, setPlaced] = useState(false);

  const handleCheckout = () => {
    setPlaced(true);
    dispatch(clearCart());
    setTimeout(() => {
      setPlaced(false);
      dispatch(closeCart());
    }, 2200);
  };

  return (
    <>
      <div className={`drawer-overlay ${isOpen ? 'open' : ''}`} onClick={() => dispatch(closeCart())} />
      <aside className={`drawer ${isOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h3>Your Bag</h3>
          <button className="drawer-close" onClick={() => dispatch(closeCart())} aria-label="Close cart">
            <FiX />
          </button>
        </div>

        <div className="drawer-body">
          {placed ? (
            <div className="drawer-empty">🎉 Order placed! Thank you for shopping with Vastraa.</div>
          ) : items.length === 0 ? (
            <div className="drawer-empty">Your bag is empty. Add something beautiful.</div>
          ) : (
            items.map((item) => (
              <div className="cart-row" key={item.id}>
                <div className="thumb">
                  <img src={imageUrlFor(item.image)} alt={item.name} />
                </div>
                <div className="info">
                  <div className="name">{item.name}</div>
                  <div className="price">Rs. {item.price.toLocaleString('en-PK')}</div>
                  
                  <div className="qty-control">
                    <button onClick={() => dispatch(decrementQuantity(item.id))} aria-label="Decrease">−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch(incrementQuantity(item.id))} aria-label="Increase">+</button>
                  </div>
                  <button className="remove-link" onClick={() => dispatch(removeFromCart(item.id))}>
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !placed && (
          <div className="drawer-footer">
            <div className="drawer-total">
              <span>Total</span>
              <span>Rs. {total.toLocaleString('en-PK')}</span>
              
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
