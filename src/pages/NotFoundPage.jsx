import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div className="state">
      <h1>페이지를 찾을 수 없습니다</h1>
      <p>주소가 맞는지 확인해 주세요.</p>
      <Link to="/" className="btn btn-primary">홈으로</Link>
    </div>
  );
}

export default NotFoundPage;