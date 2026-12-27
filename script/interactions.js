(() => {
    const english = document.documentElement.lang === "en";
    const progress = document.querySelector(".scroll-progress div");
    const backToTop = document.querySelector(".back-to-top");

    function updateScroll() {
        const height = document.documentElement.scrollHeight - window.innerHeight;
        const percent = height > 0 ? Math.max(0, Math.min(1, window.scrollY / height)) : 0;

        if (progress) {
            progress.style.transform = "scaleX(" + percent + ")";
        }

        if (backToTop) {
            backToTop.hidden = window.scrollY < 550;
        }
    }

    let pending = false;

    function requestScrollUpdate() {
        if (!pending) {
            pending = true;

            requestAnimationFrame(() => {
                updateScroll();
                pending = false;
            });
        }
    }

    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate);

    if ("ResizeObserver" in window) {
        new ResizeObserver(requestScrollUpdate).observe(document.body);
    }

    updateScroll();

    const dialog = document.getElementById("project-preview");

    if (dialog && typeof dialog.showModal === "function") {
        const previewTitle = document.getElementById("preview-title");
        const previewDescription = document.getElementById("preview-description");
        const previewMeta = document.getElementById("preview-meta");
        const previewImage = document.getElementById("preview-image");
        const previewFigure = document.getElementById("preview-figure");
        const previewTags = document.getElementById("preview-tags");
        const previewLink = document.getElementById("preview-link");
        const previewClose = dialog.querySelector(".preview-close");

        let previousFocus = null;

        document.querySelectorAll(".project").forEach(project => {
            const previewButton = project.querySelector(".quick-preview");

            if (!previewButton) {
                return;
            }

            const title = project.querySelector("h3").textContent;
            previewButton.hidden = false;
            previewButton.setAttribute("aria-label", (english ? "Preview " : "Podgląd: ") + title);

            previewButton.addEventListener("click", () => {
                previousFocus = previewButton;

                previewTitle.textContent = title;
                const image = project.querySelector(".project-media img");

                if (previewImage && previewFigure && image && image.getAttribute("src")) {
                    previewImage.src = image.getAttribute("src");
                    previewImage.alt = image.alt;
                    previewFigure.hidden = false;
                }
                previewDescription.textContent = project.querySelector(".project-body p").textContent;
                previewMeta.textContent = Array.from(project.querySelectorAll(".project-meta span")).map(item => item.textContent).join(" · ");
                previewLink.href = project.querySelector(".details-link").getAttribute("href");

                const tags = Array.from(project.querySelectorAll(".tags li")).map(tag => {
                    const item = document.createElement("li");
                    item.textContent = tag.textContent.trim();
                    return item;
                });

                previewTags.replaceChildren(...tags);
                dialog.showModal();
                previewClose.focus();
            });
        });

        previewClose.addEventListener("click", () => dialog.close());

        dialog.addEventListener("click", event => {
            if (event.target === dialog) {
                const rect = dialog.getBoundingClientRect();

                if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
                    dialog.close();
                }
            }
        });

        dialog.addEventListener("close", () => {
            if (previousFocus) {
                previousFocus.focus();
            }
        });
    }

    const blogControls = document.getElementById("blog-controls");

    if (blogControls) {
        const blogGrid = document.querySelector(".blog-grid");
        const cards = Array.from(blogGrid.querySelectorAll(".blog-card"));
        const buttons = blogControls.querySelectorAll("[data-blog-filter]");
        const search = document.getElementById("blog-search");
        const status = document.getElementById("blog-status");

        const more = document.createElement("button");

        more.type = "button";
        more.className = "button blog-more";

        blogGrid.after(more);

        let category = "all";
        let limit = 6;

        function normalize(text) {
            return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l");
        }

        function updateBlog() {
            const query = normalize(search.value.trim());
            const matching = cards.filter(card => (category === "all" || card.dataset.blogCategory === category) && normalize(card.textContent).includes(query));

            cards.forEach(card => {
                card.hidden = !matching.slice(0, limit).includes(card);
            });

            const visible = Math.min(limit, matching.length);
            status.textContent = matching.length > 0 ? (english ? "Showing " : "Wyświetlono ") + visible + " / " + matching.length : (english ? "No posts found." : "Nie znaleziono wpisów.");
            more.hidden = visible >= matching.length;
            more.textContent = english ? "Show more posts" : "Pokaż więcej wpisów";
        }

        buttons.forEach(button => {
            button.addEventListener("click", () => {
                category = button.dataset.blogFilter;
                limit = 6;

                buttons.forEach(item => {
                    const active = item === button;
                    item.classList.toggle("active", active);
                    item.setAttribute("aria-pressed", String(active));
                });

                updateBlog();
            });
        });

        search.addEventListener("input", () => {
            limit = 6;
            updateBlog();
        });

        more.addEventListener("click", () => {
            const oldLimit = limit;
            limit += 6;
            updateBlog();

            if (more.hidden) {
                const visibleCards = cards.filter(card => !card.hidden);
                const nextLink = visibleCards[oldLimit]?.querySelector("a");

                if (nextLink) {
                    nextLink.focus();
                }
            }
        });

        blogControls.hidden = false;
        updateBlog();
    }
})();
