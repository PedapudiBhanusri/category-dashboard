import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import CategoryCard from "../components/CategoryCard";
import AddCategoryModal from "../components/AddCategoryModal";
import "./Dashboard.css";

export default function Dashboard() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/categories")
      .then((res) => {
        setCategories(res.data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response.status === 401) {
          navigate("/");
        }
        setLoading(false);
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleCategoryAdded = (newCategory) => {
    setCategories([...categories, newCategory]);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Categories</h1>
        <div className="actions">
          <button
            className="add-category-btn"
            onClick={() => setShowModal(true)}
          >
            Add Category
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          {categories.length === 0 ? (
            <p>No categories found. Add a new one!</p>
          ) : (
            <div className="category-grid">
              {categories.map((cat) => (
                <CategoryCard key={cat._id} category={cat} />
              ))}
            </div>
          )}
        </>
      )}
      {showModal && (
        <AddCategoryModal
          onClose={() => setShowModal(false)}
          onCategoryAdded={handleCategoryAdded}
        />
      )}
    </div>
  );
}
