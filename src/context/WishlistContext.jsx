import { createContext, useContext, useReducer, useMemo, useEffect } from 'react';

const WishlistContext = createContext(null);

const STORAGE_KEY = 'vastraa-wishlist';

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function wishlistReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE': {
      const product = action.payload;
      const next = { ...state };
      if (next[product.id]) {
        delete next[product.id];
      } else {
        next[product.id] = product;
      }
      return next;
    }
    case 'REMOVE': {
      const next = { ...state };
      delete next[action.payload];
      return next;
    }
    default:
      return state;
  }
}

export function WishlistProvider({ children }) {
  const [items, dispatch] = useReducer(wishlistReducer, undefined, loadInitial);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const actions = useMemo(
    () => ({
      toggleWishlist: (product) => dispatch({ type: 'TOGGLE', payload: product }),
      removeFromWishlist: (id) => dispatch({ type: 'REMOVE', payload: id }),
    }),
    []
  );

  return (
    <WishlistContext.Provider value={{ items, ...actions }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (ctx === null) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return ctx;
}

export function useWishlistList() {
  return Object.values(useWishlist().items);
}

export function useIsWishlisted(id) {
  return Boolean(useWishlist().items[id]);
}
