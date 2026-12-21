function RatingFilter({ value, onChange }) {
  return (
    <select value={value} onChange={(e) => onChange(Number(e.target.value))}>
      <option value={0}>전체</option>
      <option value={5}>5점</option>
      <option value={4}>4점</option>
      <option value={3}>3점</option>
      <option value={2}>2점</option>
      <option value={1}>1점</option>
    </select>
  );
}

export default RatingFilter;
