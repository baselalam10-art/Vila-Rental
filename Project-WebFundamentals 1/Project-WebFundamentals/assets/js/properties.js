// properties button: of list buttons (by class) 
 // A_visit button: of scheduales button (by class) 
 // circle-1 button: of circles class (by class) 
 
 
 
 let properties = document.querySelectorAll(".properties"); 
 
 
 properties.forEach(function (button) { 
     button.addEventListener("mouseover", function () { 
         button.style.color = "#f35525"; 
     }); 
     button.addEventListener("mouseout", function () { 
         button.style.color = ""; 
     }); 
 }); 
 
 
 let circles = document.querySelectorAll(".circle-1"); 
 
 
 circles.forEach(function (button) { 
     button.addEventListener("mouseover", function () { 
         button.style.backgroundColor = "#f35525"; 
     }); 
     button.addEventListener("mouseout", function () { 
         button.style.backgroundColor = ""; 
     }); 
 }); 
 
 
 
 
 let btn = document.querySelector(".showAll"); 
 let bars = document.querySelectorAll(".bar, .bar_villa, .bar_apartment, .bar_penthouse"); 
 
 
 btn.addEventListener("click", function () { 
     bars.forEach(function (bar) { 
         if (bar.style.backgroundColor === "") { 
             bar.style.backgroundColor = "#2570f3ff"; 
         } else { 
             bar.style.backgroundColor = ""; 
         } 
     }); 
 }); 
 
 
 let villaBtn = document.querySelector(".properties-villa"); 
 let villas = document.querySelectorAll(".bar_villa"); 
 
 
 villaBtn.addEventListener("click", function () { 
     villas.forEach(function (villa) { 
         if (villa.style.backgroundColor === "") { 
             villa.style.backgroundColor = "#d4af37"; 
         } else { 
             villa.style.backgroundColor = ""; 
         } 
     }); 
 }); 
 
 
 let apartmentBtn = document.querySelector(".properties"); 
 let apartment = document.querySelector(".bar_apartment"); 
 
 
 apartmentBtn.addEventListener("click", function(){ 
         if (apartment.style.backgroundColor === "") { 
             apartment.style.backgroundColor = "green" 
 
 
         } else { 
             apartment.style.backgroundColor = ""; 
         } 
 });