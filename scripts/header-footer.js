//HEADER

const hamButton = document.querySelector("#hamButton");
const navBar = document.querySelector("#navBar");

hamButton.addEventListener("click", () => {
    hamButton.classList.toggle("show");
    navBar.classList.toggle("show");
});

//FOOTER

const currentYear = document.querySelector("#currentYear");
const today = new Date();
currentYear.innerHTML = `${today.getFullYear()}, `;

const lastModified = document.querySelector("#lastModified");
const modification = new Date (document.lastModified);
const formatDate = new Intl.DateTimeFormat("en-US", {dateStyle: "medium"})
lastModified.innerHTML = `Last modified: ${formatDate.format(modification)}`