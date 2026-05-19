let display = document.getElementById('display');
let expression = '';

// Append number to display
function appendNumber(num) {
    // Prevent multiple decimal points
    if (num === '.' && expression.includes('.')) {
        return;
    }
    
    expression += num;
    updateDisplay();
}

// Append operator to expression
function appendOperator(operator) {
    // Prevent multiple operators in a row
    if (expression === '' || /[+\-*/]$/.test(expression)) {
        return;
    }
    
    expression += operator;
    updateDisplay();
}

// Calculate the result
function calculate() {
    try {
        if (expression === '') {
            return;
        }
        
        // Use Function instead of eval for safer evaluation
        const result = Function('"use strict"; return (' + expression + ')')();
        expression = String(result);
        updateDisplay();
    } catch (error) {
        display.value = 'Error';
        expression = '';
    }
}

// Clear the display
function clearDisplay() {
    expression = '';
    updateDisplay();
}

// Delete last character
function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

// Update display
function updateDisplay() {
    display.value = expression || '0';
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        event.preventDefault();
        appendOperator(key);
    } else if (key === 'Enter') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});