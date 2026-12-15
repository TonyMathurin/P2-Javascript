const meldingElement = document.getElementById("melding");
const invoer = prompt("Wat is je leeftijd?");
const leeftijd = Number(invoer);

if (invoer === null || invoer.trim() === "" || Number.isNaN(leeftijd)) {
  meldingElement.textContent = "Vul een geldige leeftijd in.";
  meldingElement.style.color = "orange";
} else if (leeftijd < 18) {
  meldingElement.textContent = "Je mag hier nog niet naar binnen.";
  meldingElement.style.color = "red";
} else if (leeftijd <= 65) {
  meldingElement.textContent = "Welkom, volwassen bezoeker!";
  meldingElement.style.color = "green";
} else {
  meldingElement.textContent = "Welkom, senior bezoeker!";
  meldingElement.style.color = "green";
}
