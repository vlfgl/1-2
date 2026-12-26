import { useMemo, useState } from "react";
import { Link } from "react-router";
import RatingFilter from "../components/RatingFilter";
import ReviewList from "../components/ReviewList";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import useReviews from "../hooks/useReviews";

function ReviewListPage() {
  const [rating, setRating] = useState(0);
  const { reviews, loading, error, reload } = useReviews();

  const filteredReviews = useMemo(
    () => (rating === 0 ? reviews : reviews.filter((review) => review.rating === rating)),
    [reviews, rating]
  );
  return (
    <div>
      <div className="page-header">
        <h1>리뷰 목록</h1>
        <Link to="/reviews/new" className="btn btn-primary">리뷰 쓰기</Link>
      </div>
      <div className="toolbar">
        <RatingFilter value={rating} onChange={setRating} />
      </div>
      {loading && <Loading />}
      {error && <ErrorState onRetry={reload} />}
      {!loading && !error && <ReviewList reviews={filteredReviews} />}
    </div>
  );
}

export default ReviewListPage;