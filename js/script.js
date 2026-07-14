/* ==========================================
   KHADAR PORTFOLIO
   SCRIPT.JS
========================================== */

// =============================
// LOADER
// =============================

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if(loader){

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        },600);

    }

});

// =============================
// MOBILE MENU
// =============================

const menu = document.querySelector(".nav-menu");
const menuBtn = document.querySelector(".menu-toggle");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

menu.classList.toggle("active");

if(menu.classList.contains("active")){

menuBtn.classList.remove("fa-bars");
menuBtn.classList.add("fa-xmark");

}else{

menuBtn.classList.remove("fa-xmark");
menuBtn.classList.add("fa-bars");

}

});

}

// Close Menu

document.querySelectorAll(".nav-menu a").forEach(link=>{

link.addEventListener("click",()=>{

menu.classList.remove("active");

if(menuBtn){

menuBtn.classList.remove("fa-xmark");
menuBtn.classList.add("fa-bars");

}

});

});

// =============================
// STICKY NAVBAR
// =============================

const header = document.getElementById("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.style.background="#08121f";
header.style.boxShadow="0 10px 30px rgba(0,0,0,.3)";

}else{

header.style.background="rgba(8,18,31,.75)";
header.style.boxShadow="none";

}

});

// =============================
// ACTIVE MENU
// =============================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-150;

const height=section.offsetHeight;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

// =============================
// TYPING ANIMATION
// =============================

const typing=document.querySelector(".typing");

const words=[

"Frontend Developer",

"Web Designer",

"App Developer",

"UI / UX Designer",

"Graphic Designer",

"Video Editor",

];

let wordIndex=0;
let letterIndex=0;
let deleting=false;

function type(){

if(!typing) return;

let currentWord=words[wordIndex];

if(!deleting){

typing.textContent=currentWord.substring(0,letterIndex++);

if(letterIndex>currentWord.length){

deleting=true;

setTimeout(type,1200);

return;

}

}else{

typing.textContent=currentWord.substring(0,letterIndex--);

if(letterIndex<0){

deleting=false;

wordIndex++;

if(wordIndex>=words.length){

wordIndex=0;

}

}

}

setTimeout(type,deleting?60:120);

}

type();

// =============================
// SCROLL TOP
// =============================

const topBtn=document.querySelector(".scroll-top");

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.opacity="1";
topBtn.style.pointerEvents="auto";

}else{

topBtn.style.opacity="0";
topBtn.style.pointerEvents="none";

}

});

// =============================
// SCROLL REVEAL
// =============================

const reveals=document.querySelectorAll(

".service-card,.project,.about-grid,.contact-grid,.hero"

);

function reveal(){

reveals.forEach(item=>{

const top=item.getBoundingClientRect().top;

const windowHeight=window.innerHeight;

if(top<windowHeight-100){

item.style.opacity="1";
item.style.transform="translateY(0)";

}else{

item.style.opacity="0";
item.style.transform="translateY(60px)";

}

});

}

window.addEventListener("scroll",reveal);

reveal();

// =============================
// DARK MODE
// =============================

const themeBtn=document.querySelector(".theme-btn");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("light-mode");

if(document.body.classList.contains("light-mode")){

themeBtn.classList.remove("fa-moon");
themeBtn.classList.add("fa-sun");

}else{

themeBtn.classList.remove("fa-sun");
themeBtn.classList.add("fa-moon");

}

});