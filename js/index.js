var showListBTN = document.getElementById("showListBTN");
var sideBar = document.getElementById("Side-Bar");
var closeListBTN = document.getElementById("closeListBTN");

var Pizza = document.getElementById("Pizza");
var Pasta = document.getElementById("Pasta");
var Steak = document.getElementById("Steak");
var Hamburger = document.getElementById("Hamburger");
var Cake = document.getElementById("Cake");
var Pie = document.getElementById("Pie");

showListBTN.addEventListener("click", function(){
    sideBar.classList.remove("Side-Bar-Hide");
    showListBTN.classList.add("Slide-MenuButton");
    Pizza.classList.add("Slide");
    Pasta.classList.add("Slide");
    Steak.classList.add("Slide");
    Hamburger.classList.add("Slide");
    Cake.classList.add("Slide");
    Pie.classList.add("Slide");
    closeListBTN.classList.add("Slide-Button");
})

closeListBTN.addEventListener("click", function(){
    sideBar.classList.add("Side-Bar-Hide");
    showListBTN.classList.remove("Slide-MenuButton");
    Pizza.classList.remove("Slide");
    Pasta.classList.remove("Slide");
    Steak.classList.remove("Slide");
    Hamburger.classList.remove("Slide");
    Cake.classList.remove("Slide");
    Pie.classList.remove("Slide");
    closeListBTN.classList.remove("Slide-Button");
})