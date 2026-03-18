function InputField({ label, value, onChange }) {
  return (
    <div style={{ marginBottom: "12px" }}>
      <label style={{ fontSize: "14px", color: "#333" }}>{label}</label>
      <br />
      <input
        type="number"
        value={value}
        onChange={onChange}
        placeholder="0"
        style={{
          marginTop: "4px",
          width: "100%",
          padding: "8px",
          fontSize: "14px",
          border: "1px solid #bbb",
          borderRadius: "5px",
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}

export default InputField;
