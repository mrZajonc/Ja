const contactCopy = document.querySelector(".contact-copy");
const contactAddress = document.querySelector(".contact-email-address");
const contactStatus = document.querySelector(".contact-status");

if (contactCopy && contactAddress && contactStatus) {
    const english = document.documentElement.lang === "en";
    contactCopy.hidden = false;

    contactCopy.addEventListener("click", async () => {
        const email = contactAddress.textContent.trim();

        try {
            await navigator.clipboard.writeText(email);
            contactStatus.textContent = english ? "Email address copied." : "Skopiowano adres e-mail.";
        } catch {
            const selection = window.getSelection();

            if (selection) {
                const range = document.createRange();
                range.selectNodeContents(contactAddress);
                selection.removeAllRanges();
                selection.addRange(range);
            }

            contactStatus.textContent = english ? "Copy the selected address manually." : "Skopiuj zaznaczony adres ręcznie.";
        }
    });
}
