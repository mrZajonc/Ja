const header = document.querySelector("header");
const navigation = document.getElementById("main-nav");
const menuButton = document.querySelector(".menu-button");

if (header && navigation && menuButton) {
    document.documentElement.classList.add("js-nav");
    menuButton.hidden = false;

    const navLinks = navigation.querySelectorAll("a[href^='#']");
    const sections = Array.from(navLinks).map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);

    function updateHeader() {
        document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
    }

    function updateNavigation() {
        const offset = header.offsetHeight + 45;
        let sectionId = sections.length ? sections[0].id : "";

        sections.forEach(section => {
            if (section.getBoundingClientRect().top <= offset) {
                sectionId = section.id;
            }
        });

        navLinks.forEach(link => {
            const active = link.getAttribute("href") === "#" + sectionId;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    function closeMenu() {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        updateHeader();
    }

    menuButton.addEventListener("click", () => {
        const open = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", String(open));
        updateHeader();
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && navigation.classList.contains("open")) {
            closeMenu();
            menuButton.focus();
        }
    });

    window.addEventListener("resize", () => {
        updateHeader();
        updateNavigation();
    });

    window.addEventListener("scroll", updateNavigation, { passive: true });

    if ("ResizeObserver" in window) {
        new ResizeObserver(updateHeader).observe(header);
    }

    updateHeader();
    updateNavigation();
}
