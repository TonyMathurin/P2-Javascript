let keuze = prompt("Wat wil je drinken? Kies uit: cola, water of koffie");
let tekstElement = document.getElementById("boodschap");

if (keuze === "cola") {
    tekstElement.textContent = "Je krijgt een blikje cola 🥤";
    tekstElement.style.color = "red";
} else if (keuze === "water") {
    tekstElement.textContent = "Goed bezig, lekker gezond 💧";
    tekstElement.style.color = "blue";
} else if (keuze === "koffie") {
    tekstElement.textContent = "Energie incoming 🤎";
    tekstElement.style.color = "brown";
} else {
    tekstElement.textContent = "Dat drankje is helaas op";
    tekstElement.style.color = "gray";
}
