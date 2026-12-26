import ReviewCard from "./ReviewCard";
import EmptyState from "./EmptyState";

function ReviewList({ reviews }) {
  if (reviews.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="review-list">
      {reviews.map((review) => (
        <ReviewCard
          key={review.id}
          id={review.id}
          title={review.title}
          content={review.content}
          rating={review.rating}
        />
      ))}
    </div>
  );
}

export default ReviewList;