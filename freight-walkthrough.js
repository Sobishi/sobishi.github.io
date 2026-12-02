const invoiceRows = [...document.querySelectorAll(".invoice-table tbody tr")];
const rowButtons = invoiceRows.map((row) => row.querySelector("button"));
const run = document.querySelector("#run-audit");
const reset = document.querySelector("#reset-audit");
const result = document.querySelector("#audit-result");
const report = document.querySelector("#sample-report");
const progress = document.querySelector("#audit-progress");
const phases = [...progress.children];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let selection = null;

function selectRow(row) {
    selection = row;
    for (const item of invoiceRows) {
        item.querySelector("button").setAttribute("aria-pressed", String(item === row));
        item.classList.remove("flagged");
    }
    result.classList.remove("has-finding");
    result.textContent = row ? `Line ${row.dataset.line} selected. Run the audit to check it.` : "";
    progress.hidden = true;
    report.hidden = true;
    reset.hidden = !row;
}

function setPhase(active) {
    phases.forEach((phase, position) => {
        phase.classList.toggle("is-active", active === position);
        phase.classList.toggle("is-done", active > position);
    });
}

invoiceRows.forEach((row, position) => {
    rowButtons[position].addEventListener("click", () => selectRow(row));
});

run.addEventListener("click", async () => {
    run.disabled = true;
    reset.disabled = true;
    rowButtons.forEach((button) => { button.disabled = true; });
    report.hidden = true;
    result.classList.remove("has-finding");
    result.textContent = "";
    progress.hidden = false;
    setPhase(0);

    const seen = new Map();
    let finding;
    for (const row of invoiceRows) {
        row.classList.remove("flagged");
        row.classList.add("is-scanning");
        if (!reducedMotion.matches) await new Promise((resolve) => setTimeout(resolve, 260));
        row.classList.remove("is-scanning");
        setPhase(1);
        const charge = `${row.dataset.waybill}:${row.dataset.amount}`;
        const earlier = seen.get(charge);
        if (earlier && !finding) finding = {row, earlier};
        if (!earlier) seen.set(charge, row);
    }

    setPhase(phases.length);
    if (finding) {
        finding.row.classList.add("flagged");
        const feedback = selection === finding.row ? "You spotted it. " : "";
        result.textContent = `${feedback}Line ${finding.row.dataset.line} repeats the waybill and amount on line ${finding.earlier.dataset.line}. Flag it for review before payment.`;
        report.hidden = false;
    } else {
        result.textContent = "The audit found no repeated waybill and amount.";
    }
    result.classList.add("has-finding");
    run.disabled = false;
    reset.disabled = false;
    reset.hidden = false;
    rowButtons.forEach((button) => { button.disabled = false; });
});

reset.addEventListener("click", () => {
    selectRow(null);
    rowButtons[0].focus();
});
