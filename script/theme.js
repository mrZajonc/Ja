const themeButton = document.querySelector(".theme-button");
const themePreference = window.matchMedia("(prefers-color-scheme: light)");
const themeEnglish = document.documentElement.lang === "en";

function updateTheme(light) {
    document.documentElement.dataset.theme = light ? "light" : "dark";

    if (themeButton) {
        const label = light ? (themeEnglish ? "Dark theme" : "Ciemny motyw") : (themeEnglish ? "Light theme" : "Jasny motyw");

        themeButton.setAttribute("aria-label", label);
        themeButton.title = label;
        themeButton.querySelector(".theme-symbol").textContent = light ? "☾" : "☀";
    }
}

updateTheme(themePreference.matches);

if (themeButton) {
    themeButton.hidden = false;

    themeButton.addEventListener("click", () => {
        const light = document.documentElement.dataset.theme === "light";
        updateTheme(!light);
    });
}
