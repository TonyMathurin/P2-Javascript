
const titel = document.getElementById("mijnTitel");


titel.addEventListener("click", function() {
    
    if (titel.textContent === "Hallo") {
        titel.textContent = "Doeg";
        titel.style.color = "darkred";
        
        
        document.body.style.backgroundColor = "lightcoral";
    } else {
        titel.textContent = "Hallo";
        titel.style.color = "darkblue";
        
        document.body.style.backgroundColor = "lightblue";
    }
});
