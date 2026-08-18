function ProductCard({
  product,
  onAddToCart,
}) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />

        <button
          className="wishlist"
          aria-label="Add to wishlist"
        >
          ♡
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <h3 title={product.title}>
          {product.title}
        </h3>

        <div className="product-rating">
          <span>
            {"★".repeat(
              Math.round(product.rating?.rate || 0)
            )}
          </span>

          <small>
            {product.rating?.rate || "N/A"}
          </small>

          <small>
            ({product.rating?.count || 0})
          </small>
        </div>

        <div className="product-bottom">
          <strong>
            ${Number(product.price).toFixed(2)}
          </strong>

          <button
            className="add-button"
            onClick={() => onAddToCart(product)}
          >
            Add +
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;