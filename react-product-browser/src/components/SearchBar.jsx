const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="mb-4">
      <div className="input-group shadow-sm">
        <span className="input-group-text">
          🔍
        </span>

        <input
          type="text"
          className="form-control"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </div>

  )
}

export default SearchBar;