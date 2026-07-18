import ProductCard from './ProductCard';

export default function ProductGrid({ products, status, error }) {
  if (status === 'loading') {
    return (
      <div className="state-block">
        <div className="spinner" />
        Bringing up the collection…
      </div>
    );
  }

  if (status === 'failed') {
    return <div className="state-block error">Couldn't load the catalog: {error}</div>;
  }

  if (products.length === 0) {
    return <div className="state-block">No pieces found in this category yet.</div>;
  }

  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
