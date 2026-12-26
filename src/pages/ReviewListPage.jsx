import { useState } from "react";
import { Link } from "react-router";
import RatingFilter from "../components/RatingFilter";
import ReviewList from "../components/ReviewList";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import useReviews from "../hooks/useReviews";

function ReviewListPage() {
  const [rating, setRating] = useState(0);
  const { reviews, loading, error, reload } = useReviews();

  const filteredReviews =
    rating === 0 ? reviews : reviews.filter((review) => review.rating === rating);

  return (
    <div>
      <h1>영화 리뷰</h1>
      <Link to="/reviews/new">리뷰 쓰기</Link>
      <RatingFilter value={rating} onChange={setRating} />
      {loading && <Loading />}
      {error && <ErrorState onRetry={reload} />}
      {!loading && !error && <ReviewList reviews={filteredReviews} />}
    </div>
  );
}

export default ReviewListPage;