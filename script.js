// Check if the script is connected
console.log("Welcome to my Portfolio!");

// Example: Simple alert when a project card is clicked
const cards = document.querySelectorAll('.project-card');

cards.forEach(card => {
    card.addEventListener('click', () => {
        alert("You clicked a project! This is where you'd link to the project details.");
    });
});