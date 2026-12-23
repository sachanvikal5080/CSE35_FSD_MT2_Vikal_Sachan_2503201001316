function Cart({ items, summary, onUpdate, onRemove, onClear }) {
  return (
    <div className="cart">
      <h2>Shopping Cart</h2>
      {items.length === 0 && <p>Your cart is empty.</p>}

      {items.map((item) => (
        <div className="cart-item" key={item.product.id}>
          <img src={item.product.thumbnail} alt={item.product.title} />
          <div>
            <h4>{item.product.title}</h4>
            <p>${item.product.price}</p>
            <button
              onClick={() => onUpdate(item.product.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
            >
              -
            </button>
            <span> {item.quantity} </span>
            <button onClick={() => onUpdate(item.product.id, item.quantity + 1)}>
              +
            </button>
            <button onClick={() => onRemove(item.product.id)}>Remove</button>
          </div>
        </div>
      ))}

      <h3>Total Items: {summary.totalItems}</h3>
      <h3>Subtotal: ${summary.subtotal.toFixed(2)}</h3>
      <button onClick={onClear} disabled={items.length === 0}>
        Clear Cart
      </button>
    </div>
  );
}

export default Cart;