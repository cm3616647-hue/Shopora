import { useState, useEffect } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    image: null,
  });

  // ==============================
  // FETCH PRODUCTS
  // ==============================
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/products"
      );

      setProducts(res.data.products || []);

    } catch (err) {
      console.log(err);
    }
  };

  // ==============================
  // HANDLE INPUT
  // ==============================
  const handleChange = (e) => {
    if (e.target.name === "image") {
      setForm({
        ...form,
        image: e.target.files[0],
      });
    } else {
      setForm({
        ...form,
        [e.target.name]: e.target.value,
      });
    }
  };

  // ==============================
  // ADD / UPDATE PRODUCT
  // ==============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const data = new FormData();

      data.append("name", form.name);
      data.append("price", form.price);
      data.append("category", form.category);

      if (form.image) {
        data.append("image", form.image);
      }

      // ==========================
      // UPDATE PRODUCT
      // ==========================
      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/products/${editingId}`,
          data,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        alert("Product Updated ✅");

      } else {

        // ==========================
        // ADD PRODUCT
        // ==========================
        await axios.post(
          "http://localhost:5000/api/products",
          data,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        alert("Product Added ✅");
      }

      // RESET FORM
      setForm({
        name: "",
        price: "",
        category: "",
        image: null,
      });

      setEditingId(null);

      // REFRESH PRODUCTS
      fetchProducts();

    } catch (err) {
      console.log(err.response?.data || err.message);

      alert(
        err.response?.data?.message ||
        "Something went wrong ❌"
      );
    }
  };

  // ==============================
  // DELETE PRODUCT
  // ==============================
  const deleteProduct = async (id) => {
    try {
      const token = localStorage.getItem("token");

      if (!window.confirm("Delete this product?")) {
        return;
      }

      await axios.delete(
        `http://localhost:5000/api/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product Deleted ✅");

      fetchProducts();

    } catch (err) {
      console.log(err);

      alert("Delete failed ❌");
    }
  };

  // ==============================
  // EDIT PRODUCT
  // ==============================
  const editProduct = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name,
      price: product.price,
      category: product.category,
      image: null,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* ========================= */}
      {/* FORM */}
      {/* ========================= */}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-full max-w-md mx-auto space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">
          {editingId ? "Update Product" : "Add Product"}
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="file"
          name="image"
          onChange={handleChange}
          className="w-full"
        />

        <button className="bg-black text-white w-full py-2 rounded">
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </form>


      {/* ========================= */}
      {/* PRODUCT LIST */}
      {/* ========================= */}

      <div className="mt-10">

        <h2 className="text-3xl font-bold mb-6">
          All Products
        </h2>

        {products.length === 0 ? (
          <p>No products found ❌</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {products.map((p) => (
              <div
                key={p._id}
                className="bg-white p-4 rounded shadow"
              >
                <img
                  src={
                    p.image ||
                    "https://via.placeholder.com/300"
                  }
                  alt={p.name}
                  className="h-52 w-full object-cover rounded"
                />

                <h3 className="font-bold text-xl mt-3">
                  {p.name}
                </h3>

                <p className="text-gray-700 mt-1">
                  ₹{p.price}
                </p>

                <p className="text-gray-500 text-sm">
                  {p.category}
                </p>

                {/* ACTION BUTTONS */}
                <div className="flex gap-3 mt-4">

                  <button
                    onClick={() => editProduct(p)}
                    className="bg-blue-500 text-white px-4 py-2 rounded w-full"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteProduct(p._id)}
                    className="bg-red-500 text-white px-4 py-2 rounded w-full"
                  >
                    Delete
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;