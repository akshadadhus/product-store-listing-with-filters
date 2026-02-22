function ProductCard({ product }) {
  const imageUrl =
    product.images?.[0]
      ? `https://testbe.superbstore.in${product.images[0]}`
      : "https://via.placeholder.com/300x300?text=No+Image";

  return (
    <div className="card h-100 shadow-sm border-0 product-card">
      <div className="image-wrapper">
        <img
          src={imageUrl}
          alt={product.name}
          className="card-img-top"
        />
      </div>

      <div className="card-body d-flex flex-column">
        <h6 className="fw-semibold mb-2 text-truncate">
          {product.name}
        </h6>

        <div className="mt-auto">
          <span className="badge bg-success fs-6">
             {product.selling_price}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;