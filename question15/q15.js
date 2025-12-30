const btn = document.getElementById("themeBtn");

// Charger la préférence sauvegardée
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    btn.textContent = "Activer le Thème Clair";
}

// Bascule du thème
btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        btn.textContent = "Activer le Thème Clair";
    } else {
        localStorage.setItem("theme", "light");
        btn.textContent = "Activer le Thème Sombre";
    }
});
