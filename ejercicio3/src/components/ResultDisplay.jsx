function ResultDisplay({ result, error }) {
  return (
    <div
      style={{
        marginTop: "14px",
        padding: "10px",
        border: "1px solid #bbb",
        borderRadius: "5px",
        backgroundColor: "#f9f9f9",
        fontSize: "15px",
        textAlign: "center",
        color: error ? "red" : "#222",
      }}
    >
      {error
        ? error
        : result !== null
        ? `Resultado: ${result}`
        : "El resultado aparecerá aquí"}
    </div>
  );
}

export default ResultDisplay;
