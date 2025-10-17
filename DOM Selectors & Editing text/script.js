// Select by ID
const mainHeading = document.getElementById("main-heading");

// Select by querySelector
const subHeading = document.querySelector(".sub-heading");

// Select all matching elements
const allParagraphs = document.querySelectorAll("p");

// Change text
mainHeading.textContent = "Welcome to My Page!";

// Change color randomly on reload
const colors = ["red", "blue", "green", "orange", "purple"];
const randomColor = colors[Math.floor(Math.random() * colors.length)];
mainHeading.style.color = randomColor;
