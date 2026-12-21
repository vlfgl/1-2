import ReviewList from "../components/ReviewList";
import { reviews } from "../lib/reviews";

function HomePage() {
  return (
    <div>
      <h1>내가 본 영화를 기록하는 곳</h1>
      <h2>리뷰 미리보기</h2>
      <ReviewList reviews={reviews.slice(0, 2)} />
    </div>
  );
}

export default HomePage;