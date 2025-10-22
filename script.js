console.log('Hello!');

// H: Variabel henter et HTML-element med id-navn heroTitle
const heroTitle = document.querySelector("#heroTitle");

// M: Modifiserer variablen med CSS
heroTitle.style.color = "Yellow";

// S: Sender resultatet til console 
console.log(heroTitle);

// H
const heroDescription = document.querySelector("#heroDescription");

// M
heroDescription.classList.add("textBox");

// S
console.log(heroDescription);


// H: Hent knappen som skal trykkes på
const colorChange = document.getElementById("colorChange");
console.log(colorChange);

// M: Modifiserer funksjonen som skal skje med trykk
function colorToggle() {
    console.log("Er knappen trykket på?");

    // H
    const aboutTitle = document.querySelector("#aboutTitle");
    console.log(aboutTitle);
    const aboutDescription = document.querySelector("#aboutDescription");
    console.log(aboutDescription);

    // M
    aboutTitle.classList.add("title");
    aboutDescription.classList.add("textBox");
    aboutDescription.textContent = "Denne seksjonen er om meg..";
};

// S: Sender funksjonen til siden når vi trykker på knappen
colorChange.addEventListener("click", colorToggle);


const openCard = document.querySelector("#openCard");

function cardOpener() {
    console.log("Er kortet synlig?");

    const projectCardOne = document.querySelector("#projectCardOne");
    console.log(projectCardOne);

    projectCardOne.classList.remove("hidden");
    projectCardOne.classList.add("projectCard");
}

openCard.addEventListener("click", cardOpener);

const closeCard = document.querySelector("#closeCard");

function cardCloser() {
    console.log("Er kortet synlig?");

    const projectCardOne = document.querySelector("#projectCardOne");
    console.log(projectCardOne);

    projectCardOne.classList.remove("projectCard");
    projectCardOne.classList.add("hidden");
}

closeCard.addEventListener("click", cardCloser);