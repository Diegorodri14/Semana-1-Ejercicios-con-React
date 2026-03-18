import { useState } from "react";
import InputField from "./components/InputField";
import OperatorSelector from "./components/OperatorSelector";
import CalculatorButton from "./components/CalculatorButton";
import ResultDisplay from "./components/ResultDisplay";

function App() {
  const [numero1, setNumero1] = useState("");
  const [numero2, setNumero2] = useState("");
  const [operador, setOperador] = useState("+");
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState("");

  const handleCalcular = () => {
    const n1 = parseFloat(numero1);
    const n2 = parseFloat(numero2);

    if (isNaN(n1) || isNaN(n2)) {
      setError("Ingresa dos números válidos.");
      setResultado(null);
      return;
    }

    if (operador === "/" && n2 === 0) {
      setError("No se puede dividir entre cero.");
      setResultado(null);
      return;
    }

    setError("");
    let res;
    if (operador === "+") res = n1 + n2;
    if (operador === "-") res = n1 - n2;
    if (operador === "*") res = n1 * n2;
    if (operador === "/") res = parseFloat((n1 / n2).toFixed(4));

    setResultado(res);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#efefef",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "24px",
          borderRadius: "8px",
          width: "300px",
          border: "1px solid #ddd",
        }}
      >
        <h3 style={{ marginTop: 0, marginBottom: "16px", color: "#222" }}>
          Calculadora
        </h3>

        <InputField
          label="Número 1"
          value={numero1}
          onChange={(e) => setNumero1(e.target.value)}
        />

        <OperatorSelector
          operador={operador}
          onChange={(e) => setOperador(e.target.value)}
        />

        <InputField
          label="Número 2"
          value={numero2}
          onChange={(e) => setNumero2(e.target.value)}
        />

        <CalculatorButton onClick={handleCalcular} />

        <ResultDisplay result={resultado} error={error} />
      </div>
    </div>
  );
}

export default App;
