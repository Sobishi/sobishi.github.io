const menuButton = document.querySelector(".portfolio-menu");
const navigation = document.querySelector(".portfolio-links");
const mobile = window.matchMedia("(max-width: 820px)");

function setMenu(open) {
    menuButton.hidden = !mobile.matches;
    navigation.hidden = mobile.matches && !open;
    menuButton.setAttribute("aria-expanded", String(mobile.matches && open));
}
setMenu(false);
mobile.addEventListener("change", () => setMenu(false));
menuButton.addEventListener("click", () => setMenu(navigation.hidden));
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobile.matches && !navigation.hidden) {
        setMenu(false);
        menuButton.focus();
    }
});

const finder = document.querySelector(".project-finder");
if (finder) {
    const query = finder.querySelector("input");
    const clear = finder.querySelector("button");
    const matches = finder.querySelector("#project-matches");
    const cards = [...document.querySelectorAll(".project-grid .project-card")];
    const sections = [...document.querySelectorAll(".project-section")];

    function filterProjects() {
        const term = query.value.trim().toLowerCase();
        for (const card of cards) card.hidden = !card.textContent.toLowerCase().includes(term);
        for (const section of sections) section.hidden = !section.querySelector(".project-card:not([hidden])");
        const count = cards.filter((card) => !card.hidden).length;
        matches.textContent = term ? `${count} matching ${count === 1 ? "project" : "projects"}` : "";
        clear.hidden = !query.value;
    }
    finder.hidden = false;
    finder.addEventListener("submit", (event) => event.preventDefault());
    query.addEventListener("input", filterProjects);
    clear.addEventListener("click", () => {
        query.value = "";
        filterProjects();
        query.focus();
    });
}

const screenshots = document.querySelectorAll(".freight-screenshot");
if (screenshots.length && typeof HTMLDialogElement.prototype.showModal === "function") {
    const dialog = document.createElement("dialog");
    dialog.className = "portfolio-lightbox";
    dialog.setAttribute("aria-label", "Case study screenshot");
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Close image";
    close.addEventListener("click", () => dialog.close());
    const image = document.createElement("img");
    dialog.append(close, image);
    document.body.append(dialog);

    for (const screenshot of screenshots) {
        screenshot.addEventListener("click", (event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            image.src = screenshot.href;
            image.alt = screenshot.querySelector("img").alt;
            dialog.showModal();
        });
    }
}
