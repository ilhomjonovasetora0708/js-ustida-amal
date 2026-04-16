let qoshish = document.getElementById("plus");
let minus = document.getElementById("minus");
let reset = document.getElementById("reset");
let counter = document.getElementById("counter")

let count = 0;

qoshish.addEventListener("click" , function(){
    count++;
    counter.textContent = count;
})

minus.addEventListener("click" , function () {
    count--;
    counter.textContent = count;
})

reset.addEventListener("click" , function () {
    count = 0;
    counter.textContent = count;
})