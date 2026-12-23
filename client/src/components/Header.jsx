function Header({ count, query, onQueryChange }) {
  return (
    <header className="header">
      <h2>ShopEasy</h2>
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
      <h3>Cart ({count})</h3>
    </header>
  );
}

export default Header;