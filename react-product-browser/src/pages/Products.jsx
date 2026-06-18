import { useMemo, useState } from "react";
import useProducts from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import LoadingSpinner from "../components/LoadingSpinner";
import CategoryFilter from "../components/CategoryFilter";
import SearchBar from "../components/SearchBar";
import EmptyState from "../components/EmptyState";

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
        <EmptyState />
      ) : (
        <div className="row g-4 px-5">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="col-12 col-sm-6 col-lg-4 col-xl-3"
            >
              <ProductCard
                product={product}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
};

export default Products;