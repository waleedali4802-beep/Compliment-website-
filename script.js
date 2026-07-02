/* ==========================================================
   PREMIUM COMPLIMENT WEBSITE V1.0
   SCRIPT.JS - PART 1
   By Waleed ❤️
========================================================== */

"use strict";

/* ==========================================================
   DOM ELEMENTS
========================================================== */

const pages = document.querySelectorAll(".page");

const nextButtons = document.querySelectorAll(".nextBtn");

const restartBtn = document.getElementById("restartBtn");

const musicBtn = document.getElementById("musicBtn");

const bgMusic = document.getElementById("bgMusic");

const complimentText = document.getElementById("complimentText");

const typewriter = document.getElementById("typewriter");

/* ==========================================================
   PAGE NAVIGATION
========================================================== */

function showPage(pageId){

pages.forEach(page=>{

page.classList.remove("active");

});

const target=document.getElementById(pageId);

if(target){

target.classList.add("active");

window.scrollTo({

top:0,

behavior:"smooth"

});

}

}

nextButtons.forEach(button=>{

button.addEventListener("click",()=>{

showPage(button.dataset.next);

});

});

/* ==========================================================
   RESTART WEBSITE
========================================================== */

if(restartBtn){

restartBtn.addEventListener("click",()=>{

showPage("page1");

if(bgMusic){

bgMusic.pause();

bgMusic.currentTime=0;

}

if(musicBtn){

musicBtn.textContent="Play Our Song";

}

isPlaying=false;

});

}

/* ==========================================================
   MUSIC PLAYER
========================================================== */

let isPlaying=false;

if(musicBtn && bgMusic){

musicBtn.addEventListener("click",()=>{

if(!isPlaying){

bgMusic.play();

musicBtn.textContent="Pause Our Song";

isPlaying=true;

}else{

bgMusic.pause();

musicBtn.textContent="Play Our Song";

isPlaying=false;

}

});

}

/* ==========================================================
   AUTO MUSIC ON LETTER PAGE
========================================================== */

nextButtons.forEach(button=>{

button.addEventListener("click",()=>{

if(button.dataset.next==="page3"){

if(bgMusic){

bgMusic.play().catch(()=>{});

musicBtn.textContent="Pause Our Song";

isPlaying=true;

}

}

});

});

/* ==========================================================
   100 PREMIUM COMPLIMENTS
========================================================== */

const compliments=[

"You are the most beautiful part of every dream I have.",

"Your smile brightens every corner of my life.",

"You make ordinary days feel magical.",

"You are more beautiful than every sunset.",

"Your kindness is your greatest beauty.",

"You have the sweetest heart I've ever known.",

"Your eyes tell the most beautiful stories.",

"You inspire me to become a better person.",

"You make my heart feel peaceful.",

"You are my favorite hello.",

"You are my happiest memory.",

"You are prettier than every flower.",

"Your voice is my favorite sound.",

"You make life feel complete.",

"You are my sunshine after every storm.",

"You are wonderfully unique.",

"You have the cutest smile.",

"You deserve endless happiness.",

"You are my greatest blessing.",

"You are the reason I believe in love."

];

let complimentIndex=0;

/* ==========================================================
   NEXT COMPLIMENT
========================================================== */

const newCompliment=document.getElementById("newCompliment");

if(newCompliment){

newCompliment.addEventListener("click",()=>{

complimentIndex++;

if(complimentIndex>=compliments.length){

complimentIndex=0;

}

complimentText.style.opacity="0";

setTimeout(()=>{

complimentText.textContent=

compliments[complimentIndex];

complimentText.style.opacity="1";

},250);

});

}

/* ==========================================================
   TYPEWRITER LETTER
========================================================== */

const letter=

`My Beautiful Girl,

Every moment spent with you becomes a beautiful memory.

Your smile gives peace to my heart.

Your happiness is always my favorite prayer.

Thank you for being such a wonderful person.

No matter what happens,

I will always appreciate you,

respect you,

and pray for your happiness.

May Allah always protect your smile,

your dreams,

and your beautiful heart.

Forever Yours ❤️`;

let letterIndex=0;

function startTyping(){

if(!typewriter) return;

typewriter.innerHTML="";

letterIndex=0;

typeLetter();

}

function typeLetter(){

if(letterIndex<letter.length){

typewriter.innerHTML+=letter.charAt(letterIndex);

letterIndex++;

setTimeout(typeLetter,35);

}

}

/* ==========================================================
   START TYPEWRITER
========================================================== */

nextButtons.forEach(button=>{

button.addEventListener("click",()=>{

if(button.dataset.next==="page3"){

startTyping();

}

});

});

/* ==========================================================
   PAGE FADE EFFECT
========================================================== */

pages.forEach(page=>{

page.style.transition="opacity .5s ease";

});

/* ==========================================================
   READY
========================================================== */

console.log("Premium Compliment Website Loaded Successfully ❤️");
/* ==========================================================
   PREMIUM COMPLIMENT WEBSITE V1.0
   SCRIPT.JS - PART 2 (FINAL)
========================================================== */

/* ==========================================================
   EXTRA PREMIUM COMPLIMENTS
========================================================== */

compliments.push(

"You make every moment unforgettable.",
"Your smile feels like sunshine.",
"You are beautiful inside and out.",
"You are the reason my heart feels alive.",
"You make ordinary days extraordinary.",
"Your kindness inspires everyone around you.",
"You have the most comforting presence.",
"You are the definition of elegance.",
"You deserve all the happiness in the world.",
"You make my life brighter.",
"Your laugh is absolutely adorable.",
"You have an incredibly beautiful soul.",
"You are my favorite blessing.",
"You are stronger than you realize.",
"You make love feel effortless.",
"You are the best part of my day.",
"You are more precious than gold.",
"You are my peaceful place.",
"You are my biggest inspiration.",
"You are unforgettable.",

"Your eyes sparkle with kindness.",
"Every little thing about you is amazing.",
"You have a heart full of love.",
"You are incredibly thoughtful.",
"You make people smile effortlessly.",
"You are graceful in every way.",
"You bring peace wherever you go.",
"You are naturally beautiful.",
"You make the world a better place.",
"You deserve endless love.",
"You are one of a kind.",
"You have the sweetest personality.",
"You make every conversation special.",
"You always make life feel exciting.",
"You are a beautiful miracle.",
"You are my favorite chapter.",
"You are full of warmth.",
"You have the brightest smile.",
"You make happiness look easy.",
"You deserve every dream.",

"You are the reason I believe in destiny.",
"You make my heart feel safe.",
"You are my forever favorite.",
"You are pure happiness.",
"You are incredibly lovable.",
"You are my dream come true.",
"You are beautiful beyond words.",
"You are the calm in my chaos.",
"You complete my world.",
"You are the most special person in my life."

);

console.log("Total Compliments:", compliments.length);

/* ==========================================================
   PREMIUM LIGHTBOX
========================================================== */

const lightbox=document.getElementById("lightbox");
const lightboxImage=document.getElementById("lightboxImage");
const closeLightbox=document.getElementById("closeLightbox");

document.querySelectorAll(".gallery img").forEach(img=>{

img.addEventListener("click",()=>{

lightbox.style.display="flex";

lightboxImage.src=img.src;

lightboxImage.alt=img.alt;

});

});

if(closeLightbox){

closeLightbox.addEventListener("click",()=>{

lightbox.style.display="none";

});

}

if(lightbox){

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.style.display="none";

}

});

}

/* ==========================================================
   FLOATING HEARTS
========================================================== */

function createHeart(){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";
heart.style.left=Math.random()*100+"vw";
heart.style.bottom="-30px";
heart.style.fontSize=(18+Math.random()*20)+"px";
heart.style.pointerEvents="none";
heart.style.zIndex="999";
heart.style.transition="transform 6s linear, opacity 6s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(-120vh) rotate(360deg)";
heart.style.opacity="0";

},50);

setTimeout(()=>{

heart.remove();

},6200);

}

setInterval(createHeart,1200);

/* ==========================================================
   BUTTON HEART BURST
========================================================== */

document.querySelectorAll("button").forEach(button=>{

button.addEventListener("click",()=>{

for(let i=0;i<6;i++){

setTimeout(createHeart,i*120);

}

});

});

/* ==========================================================
   GALLERY HOVER EFFECT
========================================================== */

document.querySelectorAll(".gallery img").forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.transform="scale(1.06) rotate(1deg)";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1) rotate(0deg)";

});

});

/* ==========================================================
   WELCOME MESSAGE
========================================================== */

window.addEventListener("load",()=>{

setTimeout(()=>{

console.log("Welcome to the Premium Compliment Website ❤️");

},500);

});

/* ==========================================================
   PROJECT READY
========================================================== */

console.log("Premium Compliment Website V1.0 Ready 🚀");