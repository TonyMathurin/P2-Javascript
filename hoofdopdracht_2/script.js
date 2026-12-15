
let aantalPizzas = 0;

function voegPizzaToe() {
 
  aantalPizzas = aantalPizzas + 1;

  
  document.getElementById("titel").innerHTML = aantalPizzas + " pizza's!";

 
  if (aantalPizzas === 1) {
    document.getElementById("titel").innerHTML = "1 pizza!";
    document.getElementById("bericht").innerHTML = "De eerste is binnen!";
  } else if (aantalPizzas === 5) {
    document.getElementById("bericht").innerHTML = "Je bent al op de helft!";
  } else if (aantalPizzas === 8) {
    document.getElementById("bericht").innerHTML = "Bijna gewonnen, nog 2!";
  }

  
  if (aantalPizzas >= 10) {
    document.getElementById("win-overlay").style.display = "flex";
  }
}

function resetSpel() {
 
  aantalPizzas = 0;

  
  document.getElementById("titel").innerHTML = "0 pizza!";
  document.getElementById("bericht").innerHTML = "Klik op de knop om te beginnen!";

  
  document.getElementById("win-overlay").style.display = "none";
}
