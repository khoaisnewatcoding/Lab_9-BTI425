import { useState } from "react";
import styles from "@/styles/Calculator.module.css";

const buttonRows = [
  ["C", "E", "/", "*"],
  ["7", "8", "9", "-"],
  ["4", "5", "6", "+"],
  ["1", "2", "3", "="],
  ["0"],
];

const operators = new Set(["/", "*", "+", "-"]);

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [justEvaluated, setJustEvaluated] = useState(false);

  const handleButtonClick = (value) => {
    if (value === "C") {
      setDisplay("0");
      setJustEvaluated(false);
      return;
    }

    if (value === "=") {
      try {
        const result = eval(display);
        setDisplay(String(result));
        setJustEvaluated(true);
      } catch {
        setDisplay("Error");
        setJustEvaluated(true);
      }
      return;
    }

    setDisplay((currentDisplay) => {
      const shouldReset = justEvaluated && !operators.has(value);

      if (shouldReset || currentDisplay === "0" || currentDisplay === "Error") {
        if (operators.has(value)) {
          return currentDisplay === "Error" ? "0" : `${currentDisplay}${value}`;
        }

        return value;
      }

      return `${currentDisplay}${value}`;
    });

    setJustEvaluated(false);
  };

  return (
    <main className={styles.pageShell}>
      <section className={styles.calculator}>
        <p className={styles.eyebrow}>Calculator Lab</p>
        <h1 className={styles.title}>Automated arithmetic checks</h1>

        <input
          aria-label="Calculator display"
          className={styles.display}
          data-cy="display"
          readOnly
          value={display}
        />

        <div className={styles.buttonGrid}>
          {buttonRows.flat().map((value) => (
            <button
              key={value}
              className={`${styles.button} ${
                operators.has(value) || value === "=" ? styles.operator : ""
              } ${value === "0" ? styles.zero : ""}`}
              data-cy={`btn-${value}`}
              onClick={() => handleButtonClick(value)}
              type="button"
            >
              {value}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}