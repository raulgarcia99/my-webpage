const hamButton = document.querySelector("#hamButton");
const navBar = document.querySelector("#navBar");

hamButton.addEventListener("click", () => {
    hamButton.classList.toggle("show");
    navBar.classList.toggle("show");
});