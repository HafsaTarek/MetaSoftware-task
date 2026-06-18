import { useMemo, useState } from "react";
import useProducts from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import LoadingSpinner from "../components/LoadingSpinner";
import CategoryFilter from "../components/CategoryFilter";
import SearchBar from "../components/SearchBar";

const Products = () => {
  const { products, loading, error } = useProducts();
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    ...new Set(
      products.map(
        (product) => product.category
      )
    ),
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.title
          .toLowerCase()
          .includes(
            searchQuery.toLowerCase()
          );

      const matchesCategory =
        selectedCategory === "all" ||
        product.category ===
        selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    });
  }, [
    products,
    searchQuery,
    selectedCategory,
  ]);

  if (loading)
    return <LoadingSpinner />;

  if (error)
    return <p>{error}</p>;
  return (
    <div>
      <SearchBar
        searchTerm={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <CategoryFilter
        categories={categories}
        selectedCategory={
          selectedCategory
        }
        onChange={setSelectedCategory}
      />

      {filteredProducts.length === 0 ? (
        <h2>No Results Found</h2>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(
            (product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            )
          )}
        </div>
      )}
    </div>
  );
};

export default Products;