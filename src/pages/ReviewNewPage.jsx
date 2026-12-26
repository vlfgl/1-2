import { useNavigate } from "react-router";
import ReviewForm from "../components/ReviewForm";
import { addReview } from "../lib/reviews";
import { useToast } from "../contexts/ToastContext";

function ReviewNewPage() {
  const navigate = useNavigate();
  const showToast = useToast();

  async function handleCreate(review) {
    await addReview(review);
    showToast("리뷰를 저장했습니다.");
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