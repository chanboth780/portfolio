document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e) {

e.preventDefault()

document.querySelector(this.getAttribute("href"))
.scrollIntoView({
behavior:"smooth"
})

})
const faders = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {

faders.forEach(el => {

const rect = el.getBoundingClientRect();

if(rect.top < window.innerHeight - 100){
el.classList.add('show');
}

});

});



})
const text = "Chanboth";
let index = 0;

function typing(){

if(index < text.length){

document.getElementById("typing").innerHTML += text.charAt(index);

index++;

setTimeout(typing,120);

}

}

typing();

const gradient = document.querySelector(".mouse-gradient");

document.addEventListener("mousemove", (e) => {

let x = e.clientX;
let y = e.clientY;

gradient.style.background =
`radial-gradient(circle at ${x}px ${y}px,
rgba(90,40,180,0.25),
transparent 50%)`;

});
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for(let i=0;i<60;i++){
particles.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
size:Math.random()*2+1,
speedY:Math.random()*0.5+0.2
});
}

function animateParticles(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="rgba(170,140,255,0.25)";

particles.forEach(p=>{

p.y -= p.speedY;

if(p.y < 0){
p.y = canvas.height;
p.x = Math.random()*canvas.width;
}

ctx.beginPath();
ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
ctx.fill();

});

requestAnimationFrame(animateParticles);
}

animateParticles();
function revealAnimation(){

const reveals = document.querySelectorAll(".reveal");

for(let i = 0; i < reveals.length; i++){

let windowHeight = window.innerHeight;
let elementTop = reveals[i].getBoundingClientRect().top;
let elementVisible = 100;

if(elementTop < windowHeight - elementVisible){

reveals[i].classList.add("active");

}

}

}

window.addEventListener("scroll", revealAnimation);

const slideElements = document.querySelectorAll(".slide-right");

function slideAnimation(){

slideElements.forEach(el =>{

const position = el.getBoundingClientRect().top;
const screenPosition = window.innerHeight - 100;

if(position < screenPosition){

el.classList.add("show");

}

});

}
window.addEventListener("scroll", slideAnimation);
const reveals = document.querySelectorAll(".reveal-left, .reveal-right");

function revealProjects(){

reveals.forEach(el =>{

const windowHeight = window.innerHeight;
const elementTop = el.getBoundingClientRect().top;

if(elementTop < windowHeight - 120){
el.classList.add("active");
}

});

}

window.addEventListener("scroll", revealProjects);
const reveal = document.querySelectorAll(".reveal-left, .reveal-right");

function revealProjects(){

reveals.forEach(el =>{

const windowHeight = window.innerHeight;
const elementTop = el.getBoundingClientRect().top;

if(elementTop < windowHeight - 120){
el.classList.add("active");
}

});

}

window.addEventListener("scroll", revealProjects);
