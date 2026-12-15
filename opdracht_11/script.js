let budget = 100;
let product = 60;
const meldingElement = document.getElementById("melding");

if (budget >= product) {
  meldingElement.textContent = "U heeft genoeg geld!";
  meldingElement.style.color = "green";
} else {
  meldingElement.textContent = "Helaas, te weinig geld";
  meldingElement.style.color = "red";
}
