
"use strict";
let situations = [];
const situationList = document.getElementById("situation-list");
const situationTitle = document.getElementById("situation-title");
const stepsList = document.getElementById("steps-list");
const btnBack = document.getElementById("btn-back");
const statusText = document.getElementById("status");
function showScreen(n) {
    screen1.hidden = true;
    screen2.hidden = true;
    screen3.hidden = true;
    if (n === 1) {
        screen1.hidden = false;
    }
    if (n === 2) {
        screen2.hidden = false;
    }
    if (n === 3) {
        screen3.hidden = false;
    }
};
function showSteps(s) {
    situationTitle.textContent = s.title;
    stepsList.innerHTML = "";
    for (const step of s.steps) {
        const li = document.createElement("li");
        li.textContent = step;
        stepsList.appendChild(li);
    }
    showScreen(3);
};
function renderSituations(list) {
    situationList.innerHTML = "";
    for (const s of list) {
        const li = document.createElement("li");
        li.textContent = s.title;          // which property is the title?
        situationList.appendChild(li);  // what do you append?
        li.addEventListener("click", function () {
            showSteps(s);
        }
        )
    }
};

const btnKn = document.getElementById("btn-kn");
const btnHi = document.getElementById("btn-hi");
const btnEn = document.getElementById("btn-en");
const screen1 = document.getElementById("screen-1");
const screen2 = document.getElementById("screen-2");
const screen3 = document.getElementById("screen-3");

showScreen(1);
// console.log(result);
// const result = document.getElementById("result");
// function showLanguage(lang) {
//     result.textContent = "you chose: " + lang;
// }
btnKn.addEventListener("click", function () { showScreen(2) }
);
btnHi.addEventListener("click", function () {
    showScreen(2)
});
btnEn.addEventListener("click", function () {
    showScreen(2)
});
btnBack.addEventListener("click", function () {
    showScreen(2);
})
const btnUrgent = document.getElementById("btn-urgent");
btnUrgent.addEventListener("click", function () {
    renderSituations(situations.filter(function (s) { return s.urgent; }));
});
const btnAll = document.getElementById("btn-all");
btnAll.addEventListener("click", function () {
    renderSituations(situations);
});
console.log("1: before fetch");
const builderText = document.getElementById("builder");

async function loadSituations() {
    statusText.textContent = "loading situations...";
    try {
        const response = await fetch("situations.json");
        if (!response.ok) {
            throw new Error("Server said " + response.status);
        }
        situations = await response.json();
        statusText.textContent = "";
        renderSituations(situations);
    } catch (error) {
        statusText.textContent = "Could not load situations. Please try again.";
    }
}

async function loadBuilder() {
    builderText.textContent = "Built by Debangshu Banerjee";
    try {
        const response = await fetch("https://api.github.com/users/dab1704");
        if (!response.ok) {
            throw new Error("GitHub said " + response.status);
        }
        const user = await response.json();
        const { login, public_repos } = user;
        builderText.textContent = `Built by ${login}, who has ${public_repos} public repos.`;
    } catch (error) {
        console.log("builder failed:", error);
    }
}

loadSituations();
loadBuilder();