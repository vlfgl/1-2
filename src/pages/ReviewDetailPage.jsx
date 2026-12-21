import { Link, useParams } from "react-router";
import EmptyState from "../components/EmptyState";
import { reviews } from "../lib/reviews";

function ReviewDetailPage() {
  const { id } = useParams();
  const review = reviews.find((review) => review.id === Number(id));

  if (!review) {
    return <EmptyState message="없는 리뷰입니다." />;
  }

  return (
    <div>
      <h1>{review.title}</h1>
      <p>{"⭐".repeat(review.rating)}</p>
      <p>{review.content}</p>
      <Link to="/reviews">목록으로</Link>
    </div>
  );
}

export default ReviewDetailPage;