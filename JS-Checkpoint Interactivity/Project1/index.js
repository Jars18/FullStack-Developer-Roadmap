function schemeChange() {
  document.querySelector("#dark-scheme").addEventListener("click", function () {
    document.querySelector("body").classList.add("dark-body");
    document.getElementById("dark").style.display = "none";
  });
}
schemeChange();
