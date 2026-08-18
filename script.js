// Fade animation on page load

document.addEventListener("DOMContentLoaded", () => {

    const elements = document.querySelectorAll("h1, h2, main p, footer");

    elements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add("fade-in");
        }, index * 250);
    });

});

// Greeting based on time

const hour = new Date().getHours();

let greeting = "";

if(hour < 12){
    greeting = "Good Morning and Welcome to Taimoor Cuisine!";
}
else if(hour < 18){
    greeting = "Good Afternoon and Welcome to Taimoor Cuisine!";
}
else{
    greeting = "Good Evening and Welcome to Taimoor Cuisine!";
}

console.log(greeting);