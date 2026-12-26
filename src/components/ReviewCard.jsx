import { Link } from "react-router";

function ReviewCard({ id, title, content, rating }) {
  return (
    <Link to={`/reviews/${id}`} className="card">
      <h2>{title}</h2>
      <div className="stars">{"★".repeat(rating)}{"☆".repeat(5 - rating)}</div>
      <p className="card-content">{content}</p>
    </Link>
  );
}

export default ReviewCard;