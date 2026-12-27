const projectControls = document.getElementById("project-controls");

if (projectControls) {
    const projectCards = document.querySelectorAll(".project");
    const filterButtons = document.querySelectorAll("[data-filter]");
    const projectSearch = document.getElementById("project-search");
    const projectStatus = document.getElementById("project-status");
    const projectEnglish = document.documentElement.lang === "en";

    let category = "all";

    function normalizeProjectText(text) {
        return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l");
    }

    function filterProjects() {
        const query = normalizeProjectText(projectSearch.value.trim());
        let count = 0;

        projectCards.forEach(project => {
            const matchesCategory = category === "all" || project.dataset.category === category;
            const matchesSearch = normalizeProjectText(project.textContent).includes(query);

            project.hidden = !(matchesCategory && matchesSearch);

            if (!project.hidden) {
                count++;
            }
        });

        if (count === 0) {
            projectStatus.textContent = projectEnglish ? "No projects found." : "Nie znaleziono projektów.";
        } else {
            projectStatus.textContent = (projectEnglish ? "Projects: " : "Liczba projektów: ") + count + " / " + projectCards.length;
        }
    }

    function selectProjectCategory(value) {
        category = value;

        filterButtons.forEach(item => {
            const active = item.dataset.filter === value;

            item.classList.toggle("active", active);
            item.setAttribute("aria-pressed", String(active));
        });

        filterProjects();
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", () => selectProjectCategory(button.dataset.filter));
    });

    projectSearch.addEventListener("input", filterProjects);

    document.querySelectorAll(".project .tags li").forEach(tag => {
        const technology = tag.textContent.trim();
        const button = document.createElement("button");

        button.type = "button";
        button.className = "tag-button";
        button.textContent = technology;
        button.setAttribute("aria-label", (projectEnglish ? "Filter projects using " : "Filtruj projekty wykorzystujące ") + technology);

        button.addEventListener("click", () => {
            projectSearch.value = technology;
            selectProjectCategory("all");
            projectSearch.focus();
        });

        tag.replaceChildren(button);
    });

    projectControls.hidden = false;
    filterProjects();
}
