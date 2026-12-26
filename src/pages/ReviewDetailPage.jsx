import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import useReview from "../hooks/useReview";
import { deleteReview } from "../lib/reviews";

function ReviewDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { review, loading, error, reload } = useReview(id);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(false);

  if (loading) return <Loading />;
  if (error) return <ErrorState onRetry={reload} />;
  if (!review) return <EmptyState message="없는 리뷰입니다." />;

  async function handleDelete() {
    if (!window.confirm("이 리뷰를 삭제할까요?")) return;
    setDeleting(true);
    setDeleteError(false);
    try {
      await deleteReview(review.id);
      navigate("/reviews");
    } catch {
      setDeleteError(true);
      setDeleting(false);
    }
  }

  return (
    <div>
      <h1>{review.title}</h1>
      <p>{"⭐".repeat(review.rating)}</p>
      <p>{review.content}</p>
      {deleteError && <ErrorState message="삭제에 실패했습니다. 다시 시도하세요." />}
      <Link to={`/reviews/${review.id}/edit`}>수정</Link>{" "}
      <Button onClick={handleDelete} disabled={deleting}>
        {deleting ? "삭제 중..." : "삭제"}
      </Button>{" "}
      <Link to="/reviews">목록으로</Link>
    </div>
  );
}

export default ReviewDetailPage;