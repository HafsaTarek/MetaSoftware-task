const ProductCard = ({ product }) => {
  return (
    <div className="card h-100 shadow-sm border-0">
      <img
        src={product.image}
        alt={product.title}
        className="card-img-top p-3"
        style={{
          height: "220px",
          objectFit: "contain",
        }}
      />

      <div className="card-body d-flex flex-column">
        <span className="badge bg-primary mb-2 align-self-start">
          {product.category}
        </span>

        <h6 className="card-title">
          {product.title}
        </h6>

        <p className="text-success fw-bold mt-auto">
          ${product.price}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;