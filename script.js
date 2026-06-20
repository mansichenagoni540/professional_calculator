const display = document.getElementById('display');
const toggleBtn = document.getElementById('toggleScientific');
const sciPanel = document.getElementById('scientificPanel');
const modeIndicator = document.getElementById('modeIndicator');
const radDegBtn = document.getElementById('radDegBtn');

let currentInput = '';
let displayString = ''; // User-friendly viewing string
let shouldResetDisplay = false;
let isRadians = true; // Mode tracker

/* --- Toggle Hidden Panel --- */
toggleBtn.addEventListener('click', () => {
    sciPanel.classList.toggle('open');
});

/* --- Calculator Appends --- */
function appendValue(value) {
    if (display.innerText === '0' || shouldResetDisplay) {
        resetDisplay();
    }
    currentInput += value;
    displayString += value;
    updateDisplay();
}

// Separate function for math functions to preserve native JS Math processing
function appendScientific(jsFunc, label) {
    if (display.innerText === '0' || shouldResetDisplay) {
        resetDisplay();
    }
    currentInput += jsFunc;
    
    // Create clean display aliases
    let cleanLabel = jsFunc.replace('Math.', '');
    displayString += cleanLabel;
    updateDisplay();
}

function clearDisplay() {
    currentInput = '';
    displayString = '';
    display.innerText = '0';
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    displayString = displayString.slice(0, -1);
    display.innerText = displayString || '0';
}

function resetDisplay() {
    display.innerText = '';
    shouldResetDisplay = false;
}

function updateDisplay() {
    let formatted = displayString
        .replace(/\*/g, '×')
        .replace(/\//g, '÷')
        .replace(/sqrt\(/g, '√(')
        .replace(/PI/g, 'π');
    display.innerText = formatted || '0';
}

/* --- Radians vs Degrees Logic --- */
function toggleRadDeg() {
    isRadians = !isRadians;
    modeIndicator.innerText = isRadians ? 'RAD' : 'DEG';
    radDegBtn.innerText = isRadians ? 'DEG' : 'RAD';
}

/* --- Parse & Evaluate --- */
function calculate() {
    if (!currentInput) return;

    try {
        if (currentInput.includes('/0')) {
            display.innerText = "Error";
            clearDisplay();
            return;
        }

        let processingExpression = currentInput;

        // If in degree mode, intercept and convert trig inputs inside brackets to radians
        if (!isRadians) {
            processingExpression = processingExpression
                .replace(/Math\.sin\(([^)]+)\)/g, 'Math.sin(($1) * Math.PI / 180)')
                .replace(/Math\.cos\(([^)]+)\)/g, 'Math.cos(($1) * Math.PI / 180)')
                .replace(/Math\.tan\(([^)]+)\)/g, 'Math.tan(($1) * Math.PI / 180)');
        }

        // Evaluate safely
        const result = new Function(`return ${processingExpression}`)();
        
        // Format float resolution numbers smoothly
        const finalResult = Number(result.toFixed(8)).toString();
        
        display.innerText = finalResult;
        currentInput = finalResult;
        displayString = finalResult;
        shouldResetDisplay = true;
    } catch (error) {
        display.innerText = 'Error';
        currentInput = '';
        displayString = '';
    }
}