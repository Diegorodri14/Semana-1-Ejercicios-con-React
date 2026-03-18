function CalculatorButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        padding: "9px",
        fontSize: "14px",
        backgroundColor: "#4a90d9",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        marginTop: "4px",
      }}
    >
      Calcular
    </button>
  );
}

export default CalculatorButton;
