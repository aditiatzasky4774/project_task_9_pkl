import { useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchCategories = async () => {
    try {
      const res = await axiosClient.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Gagal mengambil data:", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axiosClient.post("/categories", { name, description });
      setName("");
      setDescription("");
      fetchCategories();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Gagal menambah kategori! Pastikan Anda sudah Login.");
    }
  };

    const handleEdit = (cat) => {
    setEditingId(cat.id);
    setName(cat.name);
    setDescription(cat.description);
    };

    const handleUpdate = async (e) => {
  e.preventDefault();
  setError("");

  try {
    await axiosClient.put(`/categories/${editingId}`, {
      name,
      description,
    });

    setName("");
    setDescription("");
    setEditingId(null);

    fetchCategories();
  } catch (err) {
    console.error(err);
    setError("Gagal mengupdate kategori!");
  }
};

  const handleDelete = async (id) => {
    if (confirm("Hapus kategori ini?")) {
      try {
        await axiosClient.delete(`/categories/${id}`);
        fetchCategories();
      } catch (err) {
        alert("Gagal menghapus kategori.");
      }
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "800px", margin: "0 auto", textAlign: "left", color: "#fff" }}>
      <h2>📁 Kelola Kategori Barang</h2>
      
      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

      <form
        onSubmit={editingId ? handleUpdate : handleSubmit}
        style={{ display: "grid", gap: "10px", margin: "20px 0" }}
>
        <input
          type="text"
          placeholder="Nama Kategori"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: "8px" }}
        />
        <input
          type="text"
          placeholder="Keterangan"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ padding: "8px" }}
        />
        <button type="submit" style={{ padding: "10px", backgroundColor: "#2196F3", color: "white", border: "none", cursor: "pointer" }}>
          {editingId ? "Simpan Perubahan" : "+ Tambah Kategori"}
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {categories.map((cat) => (
  <li
    key={cat.id}
    style={{
      background: "#2a2a2a",
      padding: "10px",
      marginBottom: "8px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}
  >
    <span>
      <b>{cat.name}</b> - {cat.description}
    </span>

    <div>
      <button
        onClick={() => handleEdit(cat)}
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
        onClick={() => handleDelete(cat.id)}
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
    </div>
  </li>
))}
      </ul>
    </div>
  );
}