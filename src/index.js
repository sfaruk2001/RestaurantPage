import "./index.css";
import { homePage } from "./home.js";
import { menuPage } from "./menu.js";
import { contactPage } from "./contact.js";


//initial homepage load
homePage();

let content = document.querySelector('#content');
let homeTab = document.querySelector('button:nth-child(1)');
let menuTab = document.querySelector('button:nth-child(2)');
let contactTab = document.querySelector('button:nth-child(3)');

function clearContent() {
    content.innerHTML = '';
}

homeTab.addEventListener('click', ()=> {
    clearContent();
    homePage();
});

menuTab.addEventListener('click', ()=> {
    clearContent();
    menuPage();
});

contactTab.addEventListener('click', () => {
    clearContent();
    contactPage();
});
