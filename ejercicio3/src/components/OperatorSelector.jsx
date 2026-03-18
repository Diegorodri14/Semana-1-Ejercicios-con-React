function OperatorSelector({ operador, onChange }) {
  return (
    <div style={{ marginBottom: "12px" }}>
      <label style={{ fontSize: "14px", color: "#333" }}>Operación</label>
      <br />
      <select
        value={operador}
        onChange={onChange}
        style={{
          marginTop: "4px",
          width: "100%",
          padding: "8px",
          fontSize: "14px",
          border: "1px solid #bbb",
          borderRadius: "5px",
          boxSizing: "border-box",
        }}
      >
        <option value="+">Suma (+)</option>
        <option value="-">Resta (-)</option>
        <option value="*">Multiplicación (×)</option>
        <option value="/">División (÷)</option>
      </select>
    </div>
  );
}

export default OperatorSelector;
