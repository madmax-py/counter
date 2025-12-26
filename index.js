increase = document.getElementById("increase");
decrease = document.getElementById("decrease");
reset = document.getElementById("reset");
number = document.getElementById("number");
x = 0

increase.addEventListener("click", function() {
    x++;
    number.textContent = x;
});


decrease.addEventListener("click", function() {
    x--;
    number.textContent = x;
});


reset.addEventListener("click", function() {
    x = 0;
    number.textContent = x;
});