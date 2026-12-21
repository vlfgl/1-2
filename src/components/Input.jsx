function Input({ label, value, onChange, error }) {
  return (
    <div style={{ margin: "12px 0" }}>
      <label>
        {label}{" "}
        <input value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default Input;