function Pagination({ page, totalPages, setPage }) {
  return (
    <div className="d-flex justify-content-center align-items-center mt-4 gap-3">

      <button
        className="btn btn-outline-secondary"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Prev
      </button>

      <span className="fw-semibold">
        Page {page} of {totalPages}
      </span>

      <button
        className="btn btn-outline-secondary"
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>

    </div>
  );
}

export default Pagination;