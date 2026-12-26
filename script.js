const taux = { TND: 1, EUR: 3.4, USD: 2.9 };

const valeur = document.querySelector("#valeur");
const depart = document.querySelector("#depart");
const arrivee = document.querySelector("#arrivee");
const resultat = document.querySelector("#resultat");

function convertir() {
  const texte = valeur.value.trim().replace(",", ".");
  const nombre = Number(texte);

  if (texte === "") {
    resultat.textContent = "Saisissez une valeur.";
  } else if (!Number.isFinite(nombre)) {
    resultat.textContent = "La valeur doit être un nombre.";
  } else {
    const total = nombre * taux[depart.value] / taux[arrivee.value];
    resultat.textContent = total.toFixed(2) + " " + arrivee.value;
  }
}

valeur.addEventListener("input", convertir);
depart.addEventListener("change", convertir);
arrivee.addEventListener("change", convertir);

document.querySelector("#inverser").addEventListener("click", () => {
  [depart.value, arrivee.value] = [arrivee.value, depart.value];
  convertir();
});

convertir();
