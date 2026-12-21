function EmptyState({ message = "표시할 데이터가 없습니다." }) {
  return <p style={{ color: "#888", padding: "32px 0" }}>{message}</p>;
}

export default EmptyState;