import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import useReview from "../hooks/useReview";
import { deleteReview } from "../lib/reviews";
import { useToast } from "../contexts/ToastContext";
import { useAuth } from "../contexts/AuthContext";

function ReviewDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const { review, loading, error, reload } = useReview(id);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(false);
  const { user } = useAuth();

  if (loading) return <Loading />;
  if (error) return <ErrorState onRetry={reload} />;
  if (!review) return <EmptyState message="없는 리뷰입니다." />;

  async function handleDelete() {
    if (!window.confirm("이 리뷰를 삭제할까요?")) return;
    setDeleting(true);
    setDeleteError(false);
    try {
      await deleteReview(review.id);
      showToast("리뷰를 삭제했습니다.");
      navigate("/reviews");
    } catch {
      setDeleteError(true);
      setDeleting(false);
    }
  }

    return (
    <div>
      <Link to="/reviews" className="back-link">← 목록으로</Link>
      <div className="panel">
        <h1>{review.title}</h1>
        <div className="stars detail-stars">
          {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
        </div>
        <p className="detail-content">{review.content}</p>
        {deleteError && <ErrorState message="삭제에 실패했습니다. 다시 시도하세요." />}
        {user && (
          <div className="detail-actions">
            <Link to={`/reviews/${review.id}/edit`} className="btn btn-secondary">수정</Link>
            <Button variant="danger" onClick={handleDelete} disabled={deleting}>
              {deleting ? "삭제 중..." : "삭제"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ReviewDetailPage;