import "./styles/style.css"
import displayHome from "./home.js";
import menuDisplay from "./menu.js";
import contactOutput from "./contact.js";

const homeBtn = document.querySelector("#home");
const menuBtn = document.querySelector("#menu");
const contactBtn = document.querySelector("#contact");
const content = document.querySelector(".content");

let currentTab = "home";

displayHome();

function clearContent() {
    content.innerHTML="";
}

homeBtn.addEventListener("click", () =>{
    if (currentTab === "home") {
        return;
    }
    currentTab = "home";
    clearContent();
    displayHome();
});

menuBtn.addEventListener("click", () => {
    if (currentTab === "menu") {
        return;
    }
    currentTab = "menu";
    clearContent();
    menuDisplay();
});

contactBtn.addEventListener("click", () => {
    if (currentTab === "contact") {
        return;
    }
    currentTab = "contact";
    clearContent();
    contactOutput();
});