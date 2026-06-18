const CategoryFilter = ({
  categories,
  selectedCategory,
  onChange,
}) => {
  return (
    <div className="d-flex flex-wrap gap-2 mb-4  w-100 px-5  mx-auto">
      <button
        className={`btn ${selectedCategory === "all"
          ? "btn-primary"
          : "btn-outline-primary"
          }`}
        onClick={() => onChange("all")}
      >
        All
      </button>

      {categories.map((category) => (
        <button
          key={category}
          className={`btn ${selectedCategory === category
            ? "btn-primary"
            : "btn-outline-primary"
            }`}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;