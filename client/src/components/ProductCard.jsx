function ProductCard({ product, onAdd }) {
  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <h3>${product.price}</h3>
      <p>Rating: {product.rating}</p>
      <button onClick={() => onAdd(product.id)}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;