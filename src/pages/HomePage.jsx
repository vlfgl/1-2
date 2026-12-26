import { Link } from "react-router";
import ReviewList from "../components/ReviewList";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import useReviews from "../hooks/useReviews";

function HomePage() {
  const { reviews, loading, error, reload } = useReviews();

  return (
    <div>
      <section className="hero">
        <h1>내가 본 영화를 기록하는 곳</h1>
        <p>본 영화마다 별점과 감상을 남겨보세요.</p>
        <Link to="/reviews/new" className="btn btn-primary">리뷰 쓰기</Link>
      </section>
      <h2 className="section-title">최근 리뷰</h2>
      {loading && <Loading />}
      {error && <ErrorState onRetry={reload} />}
      {!loading && !error && <ReviewList reviews={reviews.slice(0, 3)} />}
    </div>
  );
}

export default HomePage;