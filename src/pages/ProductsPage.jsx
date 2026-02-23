
import { useEffect, useState, useCallback } from "react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";

function ProductsPage() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [sort, setSort] = useState("");
  const [category, setCategory] = useState("");
  const [totalPages, setTotalPages] = useState(1);

  const fetchCategories = async () => {
  try {
    const res = await api.get("/frontend/categories");
    setCategories(res.data?.product_categories ?? []);
  } catch (error) {
    console.error("Failed to fetch categories", error);
  }
};

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);

      const res = await api.get("/frontend/products/", {
        params: {
          page,
          page_size: pageSize,
          sort,
          category,
        },
      });

      setProducts(res.data?.products ?? []);
      setTotalPages(res.data?.total_pages ?? 1);
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, sort, category]);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="container py-4">

      <h3 className="fw-bold mb-4">Product Listing</h3>

      <ProductFilters
        categories={categories}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        pageSize={pageSize}
        setPageSize={setPageSize}
        setPage={setPage}
      />

      {loading ? (
        <Loader />
      ) : (
        <div className="row g-4">
          {products.map((product) => (
            <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        setPage={setPage}
      />

    </div>
  );
}

export default ProductsPage;
