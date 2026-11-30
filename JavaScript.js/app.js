if (!localStorage.getItem("darkmode")) {
  localStorage.setItem("darkmode", "false");
}

document.body.classList.toggle("darkmode", localStorage.getItem("darkmode") === "true");

function ToggleTheme() {
    localStorage.setItem("darkmode", localStorage.getItem("darkmode") === "true" ? "false" : "true");
    document.body.classList.toggle("darkmode", localStorage.getItem("darkmode") === "true");
}