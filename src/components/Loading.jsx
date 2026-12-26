function Loading({ message = "불러오는 중..." }) {
  return (
    <div className="state">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}

export default Loading;