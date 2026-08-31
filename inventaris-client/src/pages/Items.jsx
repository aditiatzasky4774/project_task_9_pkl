import { useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";

export default function Items() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch Data dari API Backend
  const fetchData = async () => {
    try {
      const [resItems, resCategories] = await Promise.all([
        axiosClient.get("/items"),
        axiosClient.get("/categories"),
      ]);
      setItems(resItems.data);
      setCategories(resCategories.data);
    } catch (err) {
      console.error("Gagal mengambil data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Tambah Item Baru
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axiosClient.post("/items", {
        name,
        category_id: categoryId,
        quantity,
        price,
      });

      // Reset Form & Refresh Data
      setName("");
      setCategoryId("");
      setQuantity("");
      setPrice("");
      fetchData();
    } catch (err) {
      setError("Gagal menambah barang! Pastikan Kategori sudah ada.");
    }
  };

  // Edit Item
const handleEdit = (item) => {
  setEditingId(item.id);
  setName(item.name);
  setCategoryId(item.category_id);
  setQuantity(item.quantity);
  setPrice(item.price);
};

  // Update Item
const handleUpdate = async (e) => {
  e.preventDefault();
  setError("");

  try {
    await axiosClient.put(`/items/${editingId}`, {
      name,
      category_id: categoryId,
      quantity,
      price,
    });

    setName("");
    setCategoryId("");
    setQuantity("");
    setPrice("");
    setEditingId(null);

    fetchData();
  } catch (err) {
    console.error(err);
    setError("Gagal mengupdate barang!");
  }
};

  // Hapus Item
  const handleDelete = async (id) => {
    if (confirm("Yakin ingin menghapus barang ini?")) {
      try {
        await axiosClient.delete(`/items/${id}`);
        fetchData();
      } catch (err) {
        alert("Gagal menghapus barang.");
      }
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "900px", margin: "0 auto", textAlign: "left", color: "#fff" }}>
      <h2>📦 Kelola Data Barang (Inventaris)</h2>
      <hr style={{ margin: "20px 0" }} />

      {/* FORM TAMBAH BARANG */}
      <div style={{ background: "#2a2a2a", padding: "20px", borderRadius: "8px", marginBottom: "30px" }}>
        <h3>{editingId ? "Edit Barang" : "Tambah Barang Baru"}</h3>
        {error && <p style={{ color: "red" }}>{error}</p>}
        
        <form
            onSubmit={editingId ? handleUpdate : handleSubmit}
            style={{ display: "grid", gap: "10px", marginTop: "15px" }}
          >
          <input
            type="text"
            placeholder="Nama Barang"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ padding: "8px" }}
          />

          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            required
            style={{ padding: "8px" }}
          >
            <option value="">-- Pilih Kategori --</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Jumlah (Qty)"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
            style={{ padding: "8px" }}
          />

          <input
            type="number"
            placeholder="Harga (Rp)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            style={{ padding: "8px" }}
          />

          <button
          type="submit"
          style={{
          padding: "10px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
        >
          {editingId ? "Simpan Perubahan" : "+ Tambah Barang"}
        </button>

        </form>
      </div>

      {/* TABEL DATA BARANG */}
      <h3>Daftar Barang</h3>
      {loading ? (
        <p>Memuat data...</p>
      ) : (
        <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "#333" }}>
              <th>ID</th>
              <th>Nama Barang</th>
              <th>Kategori</th>
              <th>Jumlah</th>
              <th>Harga</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? (
              items.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.category?.name || "-"}</td>
                  <td>{item.quantity}</td>
                  <td>Rp {Number(item.price).toLocaleString("id-ID")}</td>
                  <td>
  <button
    onClick={() => handleEdit(item)}
    style={{
      backgroundColor: "#2196F3",
      color: "white",
      border: "none",
      padding: "5px 10px",
      cursor: "pointer",
      marginRight: "5px"
    }}
  >
    Edit
  </button>

  <button
    onClick={() => handleDelete(item.id)}
    style={{
      backgroundColor: "#ff4d4d",
      color: "white",
      border: "none",
      padding: "5px 10px",
      cursor: "pointer"
    }}
  >
    Hapus
  </button>
</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  Belum ada data barang.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}