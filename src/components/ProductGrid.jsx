import ProductCard from "./ProductCard";

function ProductGrid({
  products,
  onAddToCart,
}) {
  if (products.length === 0) {
    return (
      <div className="empty-products">
        <div className="empty-icon">
          🔎
        </div>

        <h3>No products found</h3>

        <p>
          Try another search or category.
        </p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductGrid;