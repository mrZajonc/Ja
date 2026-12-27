// Po dodaniu rzeczywistego pliku PDF do katalogu files zmień false na true.
const availableFiles = {
    cv: false,
    inf02: false,
    inf03: false
};

document.querySelectorAll("img[data-src]").forEach(image => {
    const preview = new Image();

    preview.onload = () => {
        image.src = image.dataset.src;
        image.hidden = false;

        const placeholder = image.parentElement.querySelector(".media-placeholder");

        if (placeholder) {
            placeholder.hidden = true;
        }
    };

    preview.src = image.dataset.src;
});

document.querySelectorAll(".optional-file[data-file]").forEach(link => {
    link.hidden = availableFiles[link.dataset.file] !== true;
});

document.querySelectorAll("[data-print]").forEach(button => {
    button.hidden = false;
    button.addEventListener("click", () => window.print());
});
