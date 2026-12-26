import { useState } from "react";
import Button from "./Button";
import Input from "./Input";
import StarRating from "./StarRating";

function ReviewForm({ initialValues = { title: "", content: "", rating: 5 }, onSubmit }) {
  const [title, setTitle] = useState(initialValues.title);
  const [content, setContent] = useState(initialValues.content);
  const [rating, setRating] = useState(initialValues.rating);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};
    if (!title.trim()) newErrors.title = "제목을 입력하세요.";
    if (!content.trim()) newErrors.content = "감상을 입력하세요.";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({ title, content, rating });
    } catch {
      setErrors({ submit: "저장에 실패했습니다. 다시 시도하세요." });
      setSubmitting(false);
    }
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      {errors.submit && <p className="form-error">{errors.submit}</p>}
      <Input label="영화 제목" value={title} onChange={setTitle} error={errors.title} />
      <div className="field">
        <span className="field-label">별점</span>
        <StarRating value={rating} onChange={setRating} />
      </div>
      <Input label="감상" value={content} onChange={setContent} error={errors.content} multiline />
      <div className="form-actions">
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? "저장 중..." : "저장"}
        </Button>
      </div>
    </form>
  );
}

export default ReviewForm;