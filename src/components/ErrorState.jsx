import Button from "./Button";

function ErrorState({ message = "요청에 실패했습니다. 다시 시도하세요.", onRetry }) {
  return (
    <div style={{ padding: "32px 0", color: "red" }}>
      <p>{message}</p>
      {onRetry && <Button onClick={onRetry}>다시 시도</Button>}
    </div>
  );
}

export default ErrorState;