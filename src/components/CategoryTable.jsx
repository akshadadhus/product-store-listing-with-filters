import api from "../api/axios";
import Swal from "sweetalert2";

function CategoryTable({ categories, refresh, onEdit }) {
  const deleteCategory = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete category?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
    });

    if (!confirm.isConfirmed) return;

    try {
      
      await api.delete(`/categories/${id}`);

      Swal.fire("Deleted!", "", "success");
      refresh();
    } catch (err) {
      Swal.fire("Error", "Delete failed", "error");
    }
  };

  return (
    <div className="table-responsive">
      <table className="table table-bordered table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Title</th>
            <th>Slug</th>
            <th className="text-center">Products</th>
            <th className="text-center">Image</th>
            <th>Updated</th>
          </tr>
        </thead>

        <tbody>
          {categories.length > 0 ? (
            categories.map((cat) => (
              <tr key={cat.id}>
                <td className="fw-semibold">{cat.name}</td>
                <td>{cat.title}</td>
                <td>{cat.slug}</td>

                <td className="text-center">{cat.product_count}</td>

                <td className="text-center">
                  <img
                    src={`https://testbe.superbstore.in${cat.image}`}
                    alt={cat.name}
                    width="50"
                    height="50"
                    style={{ objectFit: "contain" }}
                  />
                </td>

                <td>{cat.updated_at}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center py-4 text-muted">
                No categories found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CategoryTable;
