const scopeChart = document.querySelector(".scope-chart");

if (scopeChart) {
    const rows = Array.from(scopeChart.querySelectorAll(".scope-row"));
    const counts = rows.map(row => row.querySelectorAll(".scope-examples li").length);

    scopeChart.style.setProperty("--max-count", Math.max(1, ...counts));

    rows.forEach((row, index) => {
        const summary = row.querySelector(".scope-summary");
        const number = row.querySelector(".scope-count");
        const count = counts[index];

        summary.style.setProperty("--count", count);
        number.textContent = count;
        number.setAttribute("aria-label", count + (document.documentElement.lang === "en" ? " related entries" : " powiązanych pozycji"));
    });
}
