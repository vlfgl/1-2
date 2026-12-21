import { Link } from "react-router";

function ReviewCard({ id, title, content, rating }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "16px", margin: "12px 0" }}>
      <h2><Link to={`/reviews/${id}`}>{title}</Link></h2>
      <p>{"⭐".repeat(rating)}</p>
      <p>{content}</p>
    </div>
  );
}

export default ReviewCard;