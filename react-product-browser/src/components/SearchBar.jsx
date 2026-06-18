const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="mb-4 mt-4 w-100 mx-auto px-5">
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