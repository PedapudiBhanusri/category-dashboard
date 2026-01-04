import "./CategoryCard.css";

export default function CategoryCard({ category }) {
  return (
    <div className="card">
      <img
        src={category.image || "https://via.placeholder.com/250"}
        alt={category.name}
      />
      <div className="card-content">
        <h3>{category.name}</h3>
        <p>{category.itemCount} items</p>
      </div>
    </div>
  );
}
