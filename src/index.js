import "./styles/style.css"
import homeOutput from "./home.js";
import menuOutput from "./menu.js";
import contactOutput from "./contact.js";

const homeBtn = document.querySelector("#home");
const menuBtn = document.querySelector("#menu");
const contactBtn = document.querySelector("#contact");


homeBtn.addEventListener("click", homeOutput);

menuBtn.addEventListener("click", menuOutput);

contactBtn.addEventListener("click", contactOutput);