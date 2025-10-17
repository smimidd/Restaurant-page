import "./styles.css";
const menu = document.getElementById("menu");
menu.addEventListener("click", () => {
  window.location.href = "menu.html";
});
const home = document.getElementById("home");
home.addEventListener("click", () => {
  window.location.href = "index.html";
});
const about = document.getElementById("about");
about.addEventListener("click", () => {
  window.location.href = "about.html";
});
