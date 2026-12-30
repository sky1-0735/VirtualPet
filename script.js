
let frame = 1;
let selectedPet = "cat";

const cat = document.getElementById("catAnimation");
const dog = document.getElementById("dogAnimation");
const gameCat = document.getElementById("gameCat");

setInterval(function() {
    frame++;

    if (frame > 24) {
        frame = 1;
    }

    let filename = String(frame).padStart(4, "0") + ".png";

    cat.src = "cat_idle/" + filename;
    dog.src = "dog_idle/" + filename;

    gameCat.src = selectedPet + "_idle/" + filename;
}, 1000 / 24);

function adoptPet(type) {
    selectedPet = type;

    document.getElementById("Selection").hidden = true;
    document.getElementById("game").hidden = false;

    if (type === "dog") {
        document.getElementById("petTitle").textContent = "My Puppy";
    } else {
        document.getElementById("petTitle").textContent = "My Kitten";
    }
}

let fullness = 100;
let happiness = 100;

const fullnesstext= document.getElementById("fullness");
const happinesstext=document.getElementById("happiness");

function  updateStats() {
    fullnesstext.textContent = fullness;
    happinesstext.textContent = happiness;

    document.getElementById("fullnessBar").style.width = fullness + "%";
    document.getElementById("happinessBar").style.width = happiness + "%";

    updateMood();
}

function feedCat() {
    fullness = Math.min(100, fullness + 10);
    happiness = Math.min(100, happiness + 5);

    updateStats();
}

function playWithCat() {
    happiness = Math.min(100, happiness + 15);
    fullness = Math.max(0, fullness-5);

    updateStats();
}

setInterval(function() {

    if (!document.getElementById("game").hidden) {
        fullness = Math.max(0, fullness - 5);
        fullnesstext.textContent = fullness;
    }
}, 5000);

setInterval(function() {
    if (!document.getElementById("game").hidden) {
        happiness = Math.max(0, happiness - 3);
        happinesstext.textContent = happiness;
    }
}, 8000);

function updateMood() {
    const status = document.getElementById("petStatus");

    if (fullness < 30) {
        status.textContent = "I'm hungry!";
    }
    else if (happiness < 30) {
        status.textContent = "Play with me!";
    }
    else if (fullness > 80 && happiness > 80) {
        status.textContent = "I'm so happy!";
    }
    else  {
        status.textContent = "I'm feeling good.";
    }
}

function saveGame() {
    const data = {
        pet: selectedPat,
        fullness: fullness,
        happiness: happiness
    };

    localStorage.setItem("virtualPetSave", JSON.stringify(data));

    alert("Game Saved!");
}

function loadGame() {
    const saved = localStorage.getItem("virtualPetSave");

    if(saved === null) {
        alert("No saved game!");
        return;
    }

    const data = JSON.parse(saved);

    selectedPet = data.pet;
    fullness = data.fullness;
    happiness = data.happiness;

    adoptPet(selectedPet);
    updateStats();
}