function ProductFilters({
  categories,
  category,
  setCategory,
  sort,
  setSort,
  pageSize,
  setPageSize,
  setPage,
}) {
  return (
    <div className="card shadow-sm border-0 mb-4 p-3">
      <div className="row g-3">

        <div className="col-md-4">
          <label className="form-label fw-semibold">Category</label>
          <select
            className="form-select"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label fw-semibold">Sort</label>
          <select
            className="form-select"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
          >
            <option value="">Default</option>
            <option value="price-low-high">Price: Low → High</option>
            <option value="price-high-low">Price: High → Low</option>
          </select>
        </div>

        <div>
          
        </div>

        
      </div>
    </div>
  );
}

export default ProductFilters;