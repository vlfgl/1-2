function Input({ label, value, onChange, error, multiline = false, type = "text" }) {
  const Field = multiline ? "textarea" : "input";

  return (
    <label className={error ? "field has-error" : "field"}>
      <span className="field-label">{label}</span>
            <Field type={multiline ? undefined : type} value={value} onChange={(e) => onChange(e.target.value)} />
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}

export default Input;