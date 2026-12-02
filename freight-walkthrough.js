const invoiceRows = [...document.querySelectorAll(".invoice-table tbody tr")];
const run = document.querySelector("#run-audit");
const reset = document.querySelector("#reset-audit");
const result = document.querySelector("#audit-result");
const report = document.querySelector("#sample-report");
let selection = null;

function selectRow(row) {
    selection = row;
    for (const item of invoiceRows) {
        item.querySelector("button").setAttribute("aria-pressed", String(item === row));
        item.classList.remove("flagged");
    }
    result.textContent = row ? `Line ${row.dataset.line} selected. Run the audit to check it.` : "";
    report.hidden = true;
    reset.hidden = !row;
}

for (const row of invoiceRows) {
    row.querySelector("button").addEventListener("click", () => selectRow(row));
}

run.addEventListener("click", () => {
    const seen = new Set();
    const duplicate = invoiceRows.find(({dataset}) => {
        const charge = `${dataset.waybill}:${dataset.amount}`;
        if (seen.has(charge)) return true;
        seen.add(charge);
        return false;
    });
    duplicate.classList.add("flagged");
    const feedback = selection === duplicate ? "You spotted it. " : "";
    result.textContent = `${feedback}Line ${duplicate.dataset.line} repeats the waybill and amount on line 07. Flag it for review before payment.`;
    report.hidden = false;
    reset.hidden = false;
});

reset.addEventListener("click", () => {
    selectRow(null);
    invoiceRows[0].querySelector("button").focus();
});
