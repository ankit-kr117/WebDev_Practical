// Shows a message when the button is clicked
var button = document.getElementById("btn");

button.addEventListener("click", function () {
    document.getElementById("message").textContent = "Welcome to my student card!";
});
