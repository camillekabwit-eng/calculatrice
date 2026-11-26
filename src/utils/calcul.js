export const ETAT_INITIAL = {
  affichage: "0",
  precedent: null,
  operateur: null,
  nouvelleSaisie: false,
  apresEgal: false,
  erreur: false,
  historique: [],
  expression: "", // Ex : "2 + 7 ×"
};

function formater(x) {
  if (!isFinite(x)) return "Erreur";
  return String(parseFloat(x.toPrecision(12)));
}

function calculer(a, op, b) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "×") return a * b;
  if (op === "÷") {
    if (b === 0) return null;
    return a / b;
  }
  return b;
}

// R5 : On calcule TOUT à la fin, de gauche à droite
// "2 + 7 × 7" -> (2+7)=9 -> 9×7=63
function calculerExpression(expressionComplete) {
  const morceaux = expressionComplete.split(" ");
  let resultat = parseFloat(morceaux[0]);
  for (let i = 1; i < morceaux.length; i += 2) {
    const op = morceaux[i];
    const b = parseFloat(morceaux[i + 1]);
    resultat = calculer(resultat, op, b);
    if (resultat === null) return null;
  }
  return resultat;
}

export function appuyer(etat, touche) {
  if (etat.erreur && touche !== "C" && !/^[0-9]$/.test(touche)) return etat;

  if (touche === "C") return { ...ETAT_INITIAL, historique: etat.historique };

  if (touche === "←") {
    if (etat.nouvelleSaisie || etat.apresEgal || etat.erreur) return etat;
    const nouveau = etat.affichage.length > 1 ? etat.affichage.slice(0, -1) : "0";
    return { ...etat, affichage: nouveau };
  }

  if (/^[0-9.]$/.test(touche)) {
    if (touche === "." && etat.affichage.includes(".")) return etat;
    if (etat.apresEgal || etat.erreur) {
      return { ...etat, affichage: touche === "." ? "0." : touche, precedent: null, operateur: null, nouvelleSaisie: false, apresEgal: false, erreur: false, expression: "" };
    }
    let nouvelAffichage;
    if (etat.nouvelleSaisie || etat.affichage === "0") nouvelAffichage = touche === "." ? "0." : touche;
    else nouvelAffichage = etat.affichage + touche;
    if (nouvelAffichage.replace("-", "").replace(".", "").length > 12) return etat;
    return { ...etat, affichage: nouvelAffichage, nouvelleSaisie: false, erreur: false };
  }

  // Opérateur : on NE calcule PAS, on mémorise juste
  if (["+", "-", "×", "÷"].includes(touche)) {
    // Après = , on continue avec le résultat : "10 +"
    if (etat.apresEgal) {
      return { ...etat, precedent: parseFloat(etat.affichage), operateur: touche, nouvelleSaisie: true, apresEgal: false, expression: `${etat.affichage} ${touche}` };
    }
    // Si on appuie 2 fois sur un opérateur, on change juste l'opérateur : "2 +" devient "2 ×"
    if (etat.nouvelleSaisie) {
      const sansDernier = etat.expression.split(" ").slice(0, -1).join(" ");
      return { ...etat, operateur: touche, expression: `${sansDernier} ${touche}` };
    }
    // Premier opérateur ou suivant : on ajoute à l'expression
    const nouvelleExpression = etat.expression ? `${etat.expression} ${etat.affichage} ${touche}` : `${etat.affichage} ${touche}`;
    return { ...etat, precedent: parseFloat(etat.affichage), operateur: touche, nouvelleSaisie: true, expression: nouvelleExpression };
  }

  // = : C'EST ICI qu'on calcule tout d'un coup
  if (touche === "=") {
    if (!etat.expression) return etat;
    const complete = `${etat.expression} ${etat.affichage}`;
    const res = calculerExpression(complete);
    if (res === null) return { ...ETAT_INITIAL, affichage: "Erreur", erreur: true, historique: etat.historique };
    const ligne = `${complete} = ${formater(res)}`;
    return { ...etat, affichage: formater(res), precedent: null, operateur: null, nouvelleSaisie: false, apresEgal: true, expression: "", historique: [ligne, ...etat.historique].slice(0, 5) };
  }

  return etat;
}