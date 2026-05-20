// Dark Mode

let darkMode = document.getElementById("darkMode");

darkMode.onclick = function(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        darkMode.classList.replace("fa-moon","fa-sun");
    }
    else{
        darkMode.classList.replace("fa-sun","fa-moon");
    }

}

// Mobile Menu

let menu = document.getElementById("menu");

let navMenu = document.getElementById("navMenu");

menu.onclick = function(){

    navMenu.classList.toggle("active");

}

// Typing Effect

const text = [
    "Web Developer",
    "Java Developer",
    "Frontend Developer"
];

let speed = 100;

let textIndex = 0;

let charIndex = 0;

const typing = document.querySelector(".typing");

function typeWord(){

    if(charIndex < text[textIndex].length){

        typing.textContent += text[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeWord,speed);

    }
    else{

        setTimeout(eraseWord,1000);

    }

}

function eraseWord(){

    if(charIndex > 0){

        typing.textContent =
        text[textIndex].substring(0,charIndex-1);

        charIndex--;

        setTimeout(eraseWord,50);

    }
    else{

        textIndex++;

        if(textIndex >= text.length){
            textIndex = 0;
        }

        setTimeout(typeWord,500);

    }

}

window.onload = typeWord;