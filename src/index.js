const menuBtnElement = document.querySelector(".menu")
const menuBtnLine1Element = document.querySelector(".line1")
const menuBtnLine2Element = document.querySelector(".line2")
const menuBtnLine3Element = document.querySelector(".line3")
const menuBarElement = document.getElementById("menu-bar")



menuBtnElement.addEventListener("click", () => {

menuBtnLine1Element.classList.toggle("rotate-45");
menuBtnLine1Element.classList.toggle("translate-y-1.5"); 

menuBtnLine2Element.classList.toggle("opacity-0");

menuBtnLine3Element.classList.toggle("-rotate-45");
menuBtnLine3Element.classList.toggle("-translate-y-1.5"); 

menuBarElement.classList.toggle("-translate-x-full"); 
menuBarElement.classList.toggle("translate-x-0");

})