var cardOne = document.querySelector(".card-1");
var cardTwo = document.querySelector(".card-2");
var cardThree = document.querySelector(".card-3");
var cardFour = document.querySelector(".card-4");
var cardFive = document.querySelector(".card-5");
var body = document.querySelector(".background-body");
var defaultBtn = document.querySelector("button")

cardOne.addEventListener("click", function () {
    body.style.backgroundColor = "rgb(33, 30, 30)";
})
cardTwo.addEventListener("click", function () {
    body.style.backgroundColor = "rgb(70, 105, 33)";
})
cardThree.addEventListener("click", function () {
    body.style.backgroundColor = "rgb(178, 57, 14)";
})
cardFour.addEventListener("click", function () {
    body.style.backgroundColor = "rgb(141, 47, 97)";
})
cardFive.addEventListener("click", function () {
    body.style.backgroundColor = "rgb(12, 12, 55)";
})

defaultBtn.addEventListener("click", btn);

function btn(){
    body.style.backgroundColor = "rgb(118, 142, 162)"
}
