import { useNavigate, useParams } from "react-router";
import ReviewForm from "../components/ReviewForm";
import EmptyState from "../components/EmptyState";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import useReview from "../hooks/useReview";
import { updateReview } from "../lib/reviews";
import { useToast } from "../contexts/ToastContext";

function ReviewEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const { review, loading, error, reload } = useReview(id);

  if (loading) return <Loading />;
  if (error) return <ErrorState onRetry={reload} />;
  if (!review) return <EmptyState message="없는 리뷰입니다." />;

  async function handleUpdate(data) {
  await updateReview(review.id, data);
  showToast("리뷰를 수정했습니다.");
  navigate(`/reviews/${review.id}`);
  }

    return (
    <div>
      <div className="page-header">
        <h1>리뷰 수정</h1>
      </div>
      <ReviewForm initialValues={review} onSubmit={handleUpdate} />
    </div>
  );
}

export default ReviewEditPage;