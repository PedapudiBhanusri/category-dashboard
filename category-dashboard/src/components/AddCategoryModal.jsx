import { useState } from "react";
import api from "../utils/api";
import "./AddCategoryModal.css";

export default function AddCategoryModal({ onClose, onCategoryAdded }) {
  const [name, setName] = useState("");
  const [itemCount, setItemCount] = useState(0);
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !itemCount) {
      setError("All fields are required");
      return;
    }

    try {
      const res = await api.post("/categories", {
        name,
        itemCount,
        image,
      });
      onCategoryAdded(res.data);
      onClose();
    } catch (err) {
      setError("Failed to add category");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Add New Category</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="name">Category Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label htmlFor="itemCount">Item Count</label>
            <input
              id="itemCount"
              type="number"
              value={itemCount}
              onChange={(e) => setItemCount(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label htmlFor="image">Image URL</label>
            <input
              id="image"
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />
          </div>
          <div className="modal-actions">
            <button type="submit" className="btn-primary">
              Add
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
