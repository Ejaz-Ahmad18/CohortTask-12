let bulb = document.querySelector(".bulb");
let on = document.querySelector(".on");
let off = document.querySelector(".off");

let flag = 0;

on.addEventListener("click", function () {
  if (flag == 0) {
    bulb.style.backgroundColor = "yellow";
    flag = 1;
  } else {
    bulb.style.backgroundColor = "transparent";
    flag = 0;
  }
});

// off.addEventListener("click", function(){
// bulb.style.backgroundColor="black"

// })
