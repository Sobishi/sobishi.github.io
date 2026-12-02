const evidence = {
    freight: {
        image: "assets/freight-audit/pilot-results.webp",
        alt: "Freight Intelligence pilot audit summary",
        caption: "460 invoice lines audited. Five potential duplicate charges flagged for review.",
        link: "freight-audit-agent.html",
        label: "Read the freight audit case study"
    },
    inventory: {
        image: "dashboard%201%20Executive%20Overview.png",
        alt: "Inventory accuracy executive dashboard",
        caption: "Inventory accuracy moved from 45% to 98% through tighter transaction controls.",
        link: "inventory-accuracy-case-study.html",
        label: "Read the inventory accuracy case study"
    },
    logistics: {
        image: "provider-scorecard.png",
        alt: "Logistics provider scorecard",
        caption: "A provider scorecard makes service problems visible before the next performance review.",
        link: "supply-chain-logistics-improvement.html",
        label: "Read the logistics performance case study"
    }
};

const picker = document.querySelector(".evidence-picker");
if (picker) {
    const buttons = [...picker.querySelectorAll("button")];
    const image = document.querySelector("#evidence-image");
    const caption = document.querySelector("#evidence-caption");
    const link = document.querySelector("#evidence-case");
    picker.hidden = false;
    for (const button of buttons) {
        button.addEventListener("click", () => {
            const item = evidence[button.dataset.evidence];
            for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
            image.classList.remove("evidence-changed");
            image.src = item.image;
            image.alt = item.alt;
            caption.textContent = item.caption;
            link.href = item.link;
            link.textContent = item.label;
            requestAnimationFrame(() => image.classList.add("evidence-changed"));
        });
    }
}

const article = document.querySelector(".editorial-inner main");
const hero = article?.querySelector(":scope > .page-hero");
if (hero) {
    const headings = [...article.querySelectorAll(":scope > section > h2, :scope > section > .article-content > h2")];
    if (headings.length >= 3) {
        const contents = document.createElement("details");
        contents.className = "field-contents";
        const summary = document.createElement("summary");
        summary.textContent = "On this page";
        const list = document.createElement("ol");
        for (const [position, heading] of headings.entries()) {
            if (!heading.id) heading.id = `portfolio-section-${position + 1}`;
            heading.classList.add("field-anchor");
            const item = document.createElement("li");
            const link = document.createElement("a");
            link.href = `#${heading.id}`;
            link.textContent = heading.textContent.trim();
            item.append(link);
            list.append(item);
        }
        contents.append(summary, list);
        hero.after(contents);
    }
}

const experienceFigures = document.querySelectorAll("[data-experience-years]");
if (experienceFigures.length) {
    // The first role in the portfolio timeline began in March 2017.
    const today = new Date();
    const years = Math.max(0, today.getUTCFullYear() - 2017 - (today.getUTCMonth() < 2 ? 1 : 0));
    for (const figure of experienceFigures) {
        figure.textContent = String(years);
        if (figure.hasAttribute("data-count-up")) figure.dataset.countUp = String(years);
    }
}

const counters = document.querySelectorAll("[data-count-up]");
if (counters.length && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const number = new Intl.NumberFormat(document.documentElement.lang || "en");
    const observer = new IntersectionObserver((entries) => {
        for (const {target, isIntersecting} of entries) {
            if (!isIntersecting) continue;
            observer.unobserve(target);
            const goal = Number(target.dataset.countUp);
            const start = performance.now();
            function tick(now) {
                const progress = Math.min(1, Math.max(0, (now - start) / 700));
                const eased = 1 - (1 - progress) ** 3;
                target.textContent = number.format(Math.round(goal * eased));
                if (progress < 1) requestAnimationFrame(tick);
            }
            tick(start);
        }
    }, {threshold: 0.5});
    for (const counter of counters) observer.observe(counter);
}
