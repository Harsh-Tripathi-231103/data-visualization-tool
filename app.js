// Application state
let currentChart = null;
let selectedChartType = null;
let chartData = null;

// Chart types data
const chartTypes = [
    {
        id: "bar",
        name: "Bar Chart",
        description: "Compare values across categories",
        icon: "📊",
        sampleData: {
            labels: ["January", "February", "March", "April", "May"],
            datasets: [{
                label: "Sales",
                data: [12, 19, 3, 5, 2],
                backgroundColor: ["#1FB8CD", "#FFC185", "#B4413C", "#ECEBD5", "#5D878F"]
            }]
        }
    },
    {
        id: "horizontalBar",
        name: "Horizontal Bar",
        description: "Bar chart with horizontal orientation",
        icon: "📈",
        sampleData: {
            labels: ["Product A", "Product B", "Product C", "Product D"],
            datasets: [{
                label: "Revenue",
                data: [45, 25, 35, 55],
                backgroundColor: ["#1FB8CD", "#FFC185", "#B4413C", "#ECEBD5"]
            }]
        }
    },
    {
        id: "line",
        name: "Line Chart",
        description: "Show trends over time",
        icon: "📉",
        sampleData: {
            labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
            datasets: [{
                label: "Website Visits",
                data: [100, 150, 120, 180, 200],
                borderColor: "#1FB8CD",
                backgroundColor: "rgba(31, 184, 205, 0.1)",
                fill: false
            }]
        }
    },
    {
        id: "area",
        name: "Area Chart",
        description: "Line chart with filled area",
        icon: "🏔️",
        sampleData: {
            labels: ["Q1", "Q2", "Q3", "Q4"],
            datasets: [{
                label: "Quarterly Growth",
                data: [30, 45, 60, 75],
                borderColor: "#5D878F",
                backgroundColor: "rgba(93, 135, 143, 0.3)",
                fill: true
            }]
        }
    },
    {
        id: "pie",
        name: "Pie Chart",
        description: "Show parts of a whole",
        icon: "🥧",
        sampleData: {
            labels: ["Desktop", "Mobile", "Tablet"],
            datasets: [{
                data: [60, 30, 10],
                backgroundColor: ["#1FB8CD", "#FFC185", "#B4413C"]
            }]
        }
    },
    {
        id: "doughnut",
        name: "Doughnut Chart",
        description: "Pie chart with hollow center",
        icon: "🍩",
        sampleData: {
            labels: ["Chrome", "Firefox", "Safari", "Edge"],
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: ["#1FB8CD", "#FFC185", "#B4413C", "#ECEBD5"]
            }]
        }
    },
    {
        id: "scatter",
        name: "Scatter Plot",
        description: "Show correlation between variables",
        icon: "⚪",
        sampleData: {
            datasets: [{
                label: "Price vs Quality",
                data: [
                    {x: 10, y: 20},
                    {x: 15, y: 35},
                    {x: 25, y: 45},
                    {x: 35, y: 60},
                    {x: 45, y: 55}
                ],
                backgroundColor: "#1FB8CD"
            }]
        }
    },
    {
        id: "radar",
        name: "Radar Chart",
        description: "Multi-dimensional data comparison",
        icon: "🎯",
        sampleData: {
            labels: ["Speed", "Reliability", "Comfort", "Safety", "Efficiency"],
            datasets: [{
                label: "Product A",
                data: [90, 85, 70, 95, 80],
                borderColor: "#1FB8CD",
                backgroundColor: "rgba(31, 184, 205, 0.2)"
            }]
        }
    }
];

// Code templates
const codeTemplates = {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated Chart</title>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <style>
        {CSS_PLACEHOLDER}
    </style>
</head>
<body>
    <div class="chart-container">
        <canvas id="myChart"></canvas>
    </div>
    <script>
        {JS_PLACEHOLDER}
    </script>
</body>
</html>`,
    css: `.chart-container {
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
    box-sizing: border-box;
    position: relative;
    height: 400px;
}

#myChart {
    max-width: 100%;
    height: auto;
}`,
    js: `const ctx = document.getElementById('myChart').getContext('2d');
const myChart = new Chart(ctx, {
    type: '{CHART_TYPE}',
    data: {DATA_PLACEHOLDER},
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Generated Chart'
            }
        }
    }
});`
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderChartTypes();
    setupEventListeners();
    initializeFormBuilder();
}

// Render chart type selection cards
function renderChartTypes() {
    const container = document.getElementById('chartTypesGrid');
    container.innerHTML = '';
    
    chartTypes.forEach(chartType => {
        const card = document.createElement('div');
        card.className = 'chart-type-card';
        card.dataset.chartType = chartType.id;
        card.tabIndex = 0;
        
        card.innerHTML = `
            <span class="chart-icon">${chartType.icon}</span>
            <div class="chart-name">${chartType.name}</div>
            <div class="chart-description">${chartType.description}</div>
        `;
        
        card.addEventListener('click', () => selectChartType(chartType.id));
        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectChartType(chartType.id);
            }
        });
        
        container.appendChild(card);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', handleTabSwitch);
    });
    
    // Data input handlers
    document.getElementById('jsonData').addEventListener('input', handleJsonInput);
    document.getElementById('loadSampleBtn').addEventListener('click', loadSampleData);
    document.getElementById('clearDataBtn').addEventListener('click', clearData);
    
    // Form builder handlers
    document.getElementById('addRowBtn').addEventListener('click', addDataRow);
    document.getElementById('removeRowBtn').addEventListener('click', removeDataRow);
    document.getElementById('chartTitle').addEventListener('input', updateChartFromForm);
    
    // Copy buttons
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', handleCopyCode);
    });
    
    // Download and copy all buttons
    document.getElementById('downloadBtn').addEventListener('click', downloadCompleteFile);
    document.getElementById('copyAllBtn').addEventListener('click', copyAllCode);
    
    // Notification close
    document.querySelector('.notification-close').addEventListener('click', hideNotification);
}

// Handle tab switching
function handleTabSwitch(e) {
    const tabType = e.target.closest('.input-tabs, .output-tabs');
    const tabName = e.target.dataset.tab;
    
    // Remove active class from all tabs in this group
    tabType.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Show corresponding content
    const contentContainer = tabType.parentElement;
    contentContainer.querySelectorAll('.input-content, .output-content').forEach(content => {
        content.classList.remove('active');
    });
    
    const targetContent = contentContainer.querySelector(`#${tabName}Input, #${tabName}View`);
    if (targetContent) {
        targetContent.classList.add('active');
    }
}

// Select chart type
function selectChartType(chartTypeId) {
    // Remove previous selection
    document.querySelectorAll('.chart-type-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selection to clicked card
    const selectedCard = document.querySelector(`[data-chart-type="${chartTypeId}"]`);
    selectedCard.classList.add('selected');
    
    selectedChartType = chartTypeId;
    document.getElementById('selectedChartType').textContent = chartTypes.find(type => type.id === chartTypeId).name;
    
    // Load sample data if no data exists
    if (!chartData) {
        loadSampleData();
    } else {
        generateChart();
    }
}

// Load sample data for selected chart type
function loadSampleData() {
    if (!selectedChartType) return;
    
    const chartType = chartTypes.find(type => type.id === selectedChartType);
    chartData = chartType.sampleData;
    
    // Update JSON textarea
    document.getElementById('jsonData').value = JSON.stringify(chartData, null, 2);
    
    // Update form builder
    updateFormFromData();
    
    generateChart();
    hideError();
}

// Clear all data
function clearData() {
    document.getElementById('jsonData').value = '';
    chartData = null;
    clearChart();
    initializeFormBuilder();
    hideError();
}

// Handle JSON input
function handleJsonInput(e) {
    const jsonText = e.target.value.trim();
    
    if (!jsonText) {
        chartData = null;
        clearChart();
        return;
    }
    
    try {
        chartData = JSON.parse(jsonText);
        validateChartData(chartData);
        generateChart();
        updateFormFromData();
        hideError();
    } catch (error) {
        showError(`Invalid JSON: ${error.message}`);
        clearChart();
    }
}

// Validate chart data
function validateChartData(data) {
    if (!data || typeof data !== 'object') {
        throw new Error('Data must be a valid object');
    }
    
    if (selectedChartType === 'scatter') {
        if (!data.datasets || !Array.isArray(data.datasets)) {
            throw new Error('Scatter plots require datasets array');
        }
    } else {
        if (!data.labels && !data.datasets) {
            throw new Error('Data must contain labels and/or datasets');
        }
    }
}

// Initialize form builder
function initializeFormBuilder() {
    const container = document.getElementById('dataEntries');
    container.innerHTML = '';
    
    // Add initial rows
    for (let i = 0; i < 3; i++) {
        addDataRow();
    }
}

// Add data row to form builder
function addDataRow() {
    const container = document.getElementById('dataEntries');
    const rowIndex = container.children.length;
    
    const row = document.createElement('div');
    row.className = 'data-entry-row';
    row.innerHTML = `
        <div class="form-group">
            <label class="form-label">Label:</label>
            <input type="text" class="form-control data-label" placeholder="Enter label">
        </div>
        <div class="form-group">
            <label class="form-label">Value:</label>
            <input type="number" class="form-control data-value" placeholder="Enter value">
        </div>
        <button type="button" class="remove-entry-btn" onclick="removeDataRowByButton(this)">×</button>
    `;
    
    // Add event listeners to inputs
    row.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', updateChartFromForm);
    });
    
    container.appendChild(row);
}

// Remove data row
function removeDataRow() {
    const container = document.getElementById('dataEntries');
    if (container.children.length > 1) {
        container.removeChild(container.lastElementChild);
        updateChartFromForm();
    }
}

// Remove specific data row
function removeDataRowByButton(button) {
    const row = button.parentElement;
    const container = document.getElementById('dataEntries');
    if (container.children.length > 1) {
        container.removeChild(row);
        updateChartFromForm();
    }
}

// Update chart from form data
function updateChartFromForm() {
    const title = document.getElementById('chartTitle').value || 'Generated Chart';
    const entries = document.getElementById('dataEntries').children;
    
    const labels = [];
    const data = [];
    
    for (let entry of entries) {
        const labelInput = entry.querySelector('.data-label');
        const valueInput = entry.querySelector('.data-value');
        
        if (labelInput.value && valueInput.value) {
            labels.push(labelInput.value);
            data.push(parseFloat(valueInput.value));
        }
    }
    
    if (labels.length === 0 || data.length === 0) {
        chartData = null;
        clearChart();
        return;
    }
    
    // Create chart data structure
    chartData = {
        labels: labels,
        datasets: [{
            label: title,
            data: data,
            backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'].slice(0, data.length)
        }]
    };
    
    // Update JSON textarea
    document.getElementById('jsonData').value = JSON.stringify(chartData, null, 2);
    
    generateChart();
    hideError();
}

// Update form from data
function updateFormFromData() {
    if (!chartData || !chartData.labels || !chartData.datasets || !chartData.datasets[0]) return;
    
    const labels = chartData.labels;
    const data = chartData.datasets[0].data;
    const title = chartData.datasets[0].label || 'Generated Chart';
    
    document.getElementById('chartTitle').value = title;
    
    // Clear existing rows
    const container = document.getElementById('dataEntries');
    container.innerHTML = '';
    
    // Add rows for each data point
    for (let i = 0; i < labels.length; i++) {
        addDataRow();
        const row = container.children[i];
        row.querySelector('.data-label').value = labels[i];
        row.querySelector('.data-value').value = data[i];
    }
}

// Generate and display chart
function generateChart() {
    if (!selectedChartType || !chartData) return;
    
    const ctx = document.getElementById('previewChart').getContext('2d');
    
    // Destroy existing chart
    if (currentChart) {
        currentChart.destroy();
    }
    
    // Determine chart type for Chart.js
    let chartType = selectedChartType;
    if (selectedChartType === 'horizontalBar') {
        chartType = 'bar';
    } else if (selectedChartType === 'area') {
        chartType = 'line';
    }
    
    // Configure chart options
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: chartData.datasets?.[0]?.label || 'Generated Chart'
            }
        }
    };
    
    // Add specific options for horizontal bar
    if (selectedChartType === 'horizontalBar') {
        options.indexAxis = 'y';
    }
    
    // Create new chart
    currentChart = new Chart(ctx, {
        type: chartType,
        data: chartData,
        options: options
    });
    
    // Generate code
    generateCode();
}

// Clear chart
function clearChart() {
    if (currentChart) {
        currentChart.destroy();
        currentChart = null;
    }
    
    // Clear code sections
    document.getElementById('htmlCode').textContent = '';
    document.getElementById('cssCode').textContent = '';
    document.getElementById('jsCode').textContent = '';
}

// Generate exportable code
function generateCode() {
    if (!selectedChartType || !chartData) return;
    
    const chartTypeForCode = selectedChartType === 'horizontalBar' ? 'bar' : 
                            selectedChartType === 'area' ? 'line' : selectedChartType;
    
    // Generate JavaScript code
    let jsCode = codeTemplates.js
        .replace('{CHART_TYPE}', chartTypeForCode)
        .replace('{DATA_PLACEHOLDER}', JSON.stringify(chartData, null, 8));
    
    // Add horizontal bar configuration if needed
    if (selectedChartType === 'horizontalBar') {
        jsCode = jsCode.replace('options: {', 'options: {\n        indexAxis: \'y\',');
    }
    
    // Generate CSS code
    const cssCode = codeTemplates.css;
    
    // Generate HTML code
    const htmlCode = codeTemplates.html
        .replace('{CSS_PLACEHOLDER}', cssCode)
        .replace('{JS_PLACEHOLDER}', jsCode);
    
    // Update code displays
    document.getElementById('htmlCode').textContent = htmlCode;
    document.getElementById('cssCode').textContent = cssCode;
    document.getElementById('jsCode').textContent = jsCode;
}

// Handle copy code functionality  
function handleCopyCode(e) {
    const targetId = e.target.dataset.target;
    const codeElement = document.getElementById(targetId);
    const text = codeElement.textContent;
    
    copyToClipboard(text).then(() => {
        const btn = e.target;
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.classList.remove('copied');
        }, 2000);
        
        showNotification('Code copied to clipboard!');
    }).catch(() => {
        showNotification('Failed to copy code', 'error');
    });
}

// Copy all code
function copyAllCode() {
    const html = document.getElementById('htmlCode').textContent;
    const css = document.getElementById('cssCode').textContent;
    const js = document.getElementById('jsCode').textContent;
    
    const allCode = `HTML:\n${html}\n\nCSS:\n${css}\n\nJavaScript:\n${js}`;
    
    copyToClipboard(allCode).then(() => {
        showNotification('All code copied to clipboard!');
    }).catch(() => {
        showNotification('Failed to copy code', 'error');
    });
}

// Download complete HTML file
function downloadCompleteFile() {
    const htmlContent = document.getElementById('htmlCode').textContent;
    
    if (!htmlContent) {
        showNotification('Please generate a chart first', 'error');
        return;
    }
    
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedChartType || 'chart'}-${Date.now()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Chart file downloaded successfully!');
}

// Copy to clipboard utility
async function copyToClipboard(text) {
    if (navigator.clipboard) {
        return navigator.clipboard.writeText(text);
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        return Promise.resolve();
    }
}

// Show error message
function showError(message) {
    const errorElement = document.getElementById('errorMessage');
    errorElement.textContent = message;
    errorElement.classList.remove('hidden');
}

// Hide error message
function hideError() {
    const errorElement = document.getElementById('errorMessage');
    errorElement.classList.add('hidden');
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const messageElement = notification.querySelector('.notification-message');
    
    messageElement.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.add('show');
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        hideNotification();
    }, 3000);
}

// Hide notification
function hideNotification() {
    document.getElementById('notification').classList.remove('show');
}

// Make removeDataRowByButton available globally
window.removeDataRowByButton = removeDataRowByButton;