/* Typing animation */
const textArray = ["Student Developer", "Web Designer", "Java Programmer", "Tech Enthusiast"];
let index = 0;
let charIndex = 0;
const typingElement = document.querySelector(".typing");

function typeEffect(){
    if(charIndex < textArray[index].length){
        typingElement.textContent += textArray[index].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 120);
    }else{
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect(){
    if(charIndex > 0){
        typingElement.textContent = textArray[index].substring(0, charIndex-1);
        charIndex--;
        setTimeout(eraseEffect, 80);
    }else{
        index = (index + 1) % textArray.length;
        setTimeout(typeEffect, 500);
    }
}

typeEffect();

/* Scroll reveal */
window.addEventListener("scroll", reveal);

function reveal(){
    const reveals = document.querySelectorAll(".reveal");
    for(let i=0;i<reveals.length;i++){
        const windowHeight = window.innerHeight;
        const revealTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 150;

        if(revealTop < windowHeight - revealPoint){
            reveals[i].classList.add("active");
        }
    }
}

/* Contact form */
function sendMessage(e){
    e.preventDefault();
    alert("Message sent successfully!");
}