document.addEventListener("DOMContentLoaded",function(){

const header=document.querySelector(".main-header");

window.addEventListener("scroll",function(){
if(window.scrollY>50){
header.classList.add("scrolled");
}else{
header.classList.remove("scrolled");
}
});

});
const header=document.getElementById("header");
const navLinks=document.querySelectorAll(".nav-item");

window.addEventListener("scroll",()=>{
header.classList.toggle("scrolled",window.scrollY>50);
});

const sections=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{
let current="";
sections.forEach(section=>{
const sectionTop=section.offsetTop;
if(pageYOffset>=sectionTop-200){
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

const hamburger=document.getElementById("hamburger");
const nav=document.getElementById("navLinks");

hamburger.addEventListener("click",()=>{
nav.classList.toggle("show");
});
