import { useState, useEffect } from "react";
import { Calculatrice } from "./components/index.js";
import { ETAT_INITIAL, appuyer } from "./utils/calcul.js";

const TOUCHES = [
  { t: "C", variante: "operateur" },
  { t: "←", variante: "operateur" },
  { t: "÷", variante: "operateur" },
  { t: "×", variante: "operateur" },
  { t: "7" }, { t: "8" }, { t: "9" },
  { t: "-", variante: "operateur" },
  { t: "4" }, { t: "5" }, { t: "6" },
  { t: "+", variante: "operateur" },
  { t: "1" }, { t: "2" }, { t: "3" },
  { t: "=", variante: "egal", haute: true },
  { t: "0", large: true },
  { t: "." },
];

function UneCalculatrice({ avecHistorique, presserClavier }) {
  const [etat, setEtat] = useState(ETAT_INITIAL);

  const presser = (touche) => setEtat((e) => appuyer(e, touche));

  useEffect(() => {
    if (!presserClavier) return;
    const gerer = (e) => {
      if ("0123456789.,+-".includes(e.key)) presser(e.key === "," ? "." : e.key);
      else if (e.key === "*") presser("×");
      else if (e.key === "/") { e.preventDefault(); presser("÷"); }
      else if (e.key === "Enter" || e.key === "=") presser("=");
      else if (e.key === "Escape") presser("C");
      else if (e.key === "Backspace") presser("←");
    };
    window.addEventListener("keydown", gerer);
    return () => window.removeEventListener("keydown", gerer);
  }, [presserClavier]);

  // En haut, petit : on affiche TOUT le calcul en cours, ex : "2 + 7 ×"
  // Pas de calcul par étape, on attend "="
  const operation = etat.expression.replaceAll(".", ",");

  return (
    <Calculatrice>
      <Calculatrice.Title>Calculatrice LoanoFlix</Calculatrice.Title>
      <Calculatrice.Screen operation={operation} value={etat.affichage.replace(".", ",")} />
      <Calculatrice.Keypad>
        {TOUCHES.map((b) => (
          <Calculatrice.Key
            key={b.t}
            variante={b.variante}
            large={b.large}
            haute={b.haute}
            onClick={() => presser(b.t)}
          >
            {b.t}
          </Calculatrice.Key>
        ))}
      </Calculatrice.Keypad>
      {avecHistorique && etat.historique.length > 0 && (
        <div style={{ color: "#aaa", marginTop: "12px", fontSize: "14px", textAlign: "right" }}>
          {etat.historique.map((ligne, i) => (
            <div key={i}>{ligne.replaceAll(".", ",")}</div>
          ))}
        </div>
      )}
    </Calculatrice>
  );
}

export default function App() {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        justifyContent: "center",
        alignItems: "flex-start",
        flexWrap: "wrap",
        padding: "20px",
      }}
    >
      <div>
        <p style={{ color: "#fff", textAlign: "center", fontFamily: "sans-serif" }}>
          Version demandée (à gauche)
        </p>
        <UneCalculatrice avecHistorique={false} presserClavier={false} />
      </div>
      <div>
        <p style={{ color: "#fff", textAlign: "center", fontFamily: "sans-serif" }}>
          Version avec bonus (à droite)
        </p>
        <UneCalculatrice avecHistorique={true} presserClavier={true} />
      </div>
    </div>
  );
}