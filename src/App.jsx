import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from './components/layout/Navbar';
import Hero from './components/layout/Hero';
import Footer from './components/layout/Footer';
import ProductGrid from './components/product/ProductGrid';
import CartDrawer from './components/cart/CartDrawer';
import WishlistDrawer from './components/cart/WishlistDrawer';
import {
  loadCatalog,
  selectVisibleProducts,
  selectProductsStatus,
  selectProductsError,
  selectActiveCategory,
} from './features/products/productsSlice';

export default function App() {
  const dispatch = useDispatch();
  const products = useSelector(selectVisibleProducts);
  const status = useSelector(selectProductsStatus);
  const error = useSelector(selectProductsError);
  const activeCategory = useSelector(selectActiveCategory);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  useEffect(() => {
    dispatch(loadCatalog());
  }, [dispatch]);

  return (
    <>
      <Navbar onOpenWishlist={() => setWishlistOpen(true)} />
      <Hero />

      <main className="container" id="shop">
        <div className="shop-header">
          <h2>{activeCategory}</h2>
          <span className="count">{products.length} pieces</span>
        </div>
        <ProductGrid products={products} status={status} error={error} />
      </main>

      <Footer />
      <CartDrawer />
      <WishlistDrawer isOpen={wishlistOpen} onClose={() => setWishlistOpen(false)} />
    </>
  );
}
