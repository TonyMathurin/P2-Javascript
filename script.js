let aantal = 0;

const tellerElement = document.getElementById("teller");
const waarschuwingElement = document.getElementById("waarschuwing");
const plusKnop = document.getElementById("plus-knop");
const minKnop = document.getElementById("min-knop");
const resetKnop = document.getElementById("reset-knop");

function updateScherm() {
  tellerElement.textContent = aantal;

  if (aantal >= 5) {
    waarschuwingElement.textContent = "Pauze? Water is ook lekker";
    tellerElement.className = "rood";
  } else if (aantal >= 3) {
    waarschuwingElement.textContent = "Dat zijn er best veel...";
    tellerElement.className = "oranje";
  } else {
    waarschuwingElement.textContent = "";
    tellerElement.className = "groen";
  }
}

plusKnop.addEventListener("click", function() {
  aantal = aantal + 1;
  updateScherm();
});

minKnop.addEventListener("click", function() {
  if (aantal > 0) {
    aantal = aantal - 1;
    updateScherm();
  }
});

resetKnop.addEventListener("click", function() {
  aantal = 0;
  updateScherm();
});
