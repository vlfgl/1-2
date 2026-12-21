import { useState } from "react";
import RatingFilter from "../components/RatingFilter";
import ReviewList from "../components/ReviewList";
import { reviews } from "../lib/reviews";
import { Link } from "react-router";

function ReviewListPage() {
  const [rating, setRating] = useState(0);

  const filteredReviews =
    rating === 0 ? reviews : reviews.filter((review) => review.rating === rating);

  return (
    <div>
      <h1>영화 리뷰</h1>
      <Link to="/reviews/new">리뷰 쓰기</Link>
      <RatingFilter value={rating} onChange={setRating} />
      <ReviewList reviews={filteredReviews} />
    </div>
  );
}

export default ReviewListPage;