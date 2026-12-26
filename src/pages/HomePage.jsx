import ReviewList from "../components/ReviewList";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import useReviews from "../hooks/useReviews";

function HomePage() {
  const { reviews, loading, error, reload } = useReviews();

  return (
    <div>
      <h1>내가 본 영화를 기록하는 곳</h1>
      <h2>최근 리뷰</h2>
      {loading && <Loading />}
      {error && <ErrorState onRetry={reload} />}
      {!loading && !error && <ReviewList reviews={reviews.slice(0, 2)} />}
    </div>
  );
}

export default HomePage;