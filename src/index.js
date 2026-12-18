import loadHome from "./home.js"
import loadAbout from "./about.js";
import loadMenu from "./menu.js";
const navBtn = document.getElementsByClassName("nav");
const homeBtn = document.getElementById("home");
const menuBtn = document.getElementById("menu");
const aboutBtn = document.getElementById("about");

loadHome();

Array.from(navBtn).forEach((btn) => {
    btn.addEventListener('click', () => {
        const home = document.querySelector('div#content');
        home.innerHTML = "";
    });
});

homeBtn.addEventListener('click', () => {
    loadHome();
})

aboutBtn.addEventListener('click', () => {
    loadAbout();
})

menuBtn.addEventListener('click', () => {
    loadMenu();
})



