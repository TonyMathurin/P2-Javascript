let budget = 100; // Hard gecodeerd budget
let product = Number(prompt("Hoeveel kost het product dat je wilt kopen?"));

if (budget >= product) {
    console.log("Je hebt genoeg geld om dit product te kopen!");
} else {
    console.log("Je hebt helaas niet genoeg geld voor dit product.");
}
