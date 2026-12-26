import { useNavigate } from "react-router";
import ReviewForm from "../components/ReviewForm";
import { addReview } from "../lib/reviews";

function ReviewNewPage() {
  const navigate = useNavigate();

  async function handleCreate(review) {
    await addReview(review);
    navigate("/reviews");
  }

  return (
    <div>
      <div className="page-header">
        <h1>리뷰 쓰기</h1>
      </div>
      <ReviewForm onSubmit={handleCreate} />
    </div>
  );
}

export default ReviewNewPage;