/* ==========================================================
   Dashboard
   The summary numbers (revenue, profit, margin, sales) are in
   pages/dashboard.html. The chart is drawn from weeklyRevenue.
   ========================================================== */

const CHART_MAX = 15000; // top of the y-axis (matches the 15k label)

const weeklyRevenue = [
    { label: 'Week 1', value: 0 },
    { label: 'Week 2', value: 7200 },
    { label: 'Week 3', value: 6800 },
    { label: 'Week 4', value: 12500 }
];

const pesoWhole = new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0
});

function drawChart(points, max) {
    const plot = document.getElementById('plot');
    const line = document.getElementById('chart-line');
    const tooltip = document.getElementById('chart-tooltip');
    const xAxis = document.getElementById('x-axis');
    const count = points.length;

    // Each point sits in the middle of its equal-width column
    const coords = points.map((point, i) => ({
        x: ((i + 0.5) / count) * 100,
        y: 100 - (point.value / max) * 100
    }));

    line.setAttribute('points', coords.map(c => `${c.x},${c.y}`).join(' '));

    coords.forEach((c, i) => {
        const dot = document.createElement('span');
        dot.className = i === count - 1 ? 'dot active' : 'dot';
        dot.style.left = `${c.x}%`;
        dot.style.top = `${c.y}%`;
        plot.appendChild(dot);

        const label = document.createElement('span');
        label.textContent = points[i].label;
        xAxis.appendChild(label);
    });

    // Tooltip on the latest point
    const last = coords[count - 1];
    tooltip.textContent = pesoWhole.format(points[count - 1].value);
    tooltip.style.left = `${last.x}%`;
    tooltip.style.top = `${last.y}%`;
}

drawChart(weeklyRevenue, CHART_MAX);

/* Fade the stat cards in once they scroll into view */
const statCards = document.querySelectorAll('.stat');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    statCards.forEach(card => observer.observe(card));
} else {
    statCards.forEach(card => card.classList.add('show'));
}
