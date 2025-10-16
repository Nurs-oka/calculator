const display = document.getElementById('display');
let lastInputIsOperator = false;
const mathOperators = ['+', '-', '*', '/'];

function appendValue(value) {
    const displayValue = display.value;
    const lastChar = displayValue.slice(-1);
    const isOperator = mathOperators.includes(value);

    if (displayValue === '0' && value !== '.') {
        display.value = value;
    } else if (isOperator && mathOperators.includes(lastChar)) {
        display.value = displayValue.slice(0, -1) + value;
    } else {
        display.value += value;
    }
    lastInputIsOperator = isOperator;
}

function clearDisplay() {
    display.value = '0';
    lastInputIsOperator = false;
}

function deleteLast() {
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
        lastInputIsOperator = mathOperators.includes(display.value.slice(-1));
    } else {
        display.value = '0';
        lastInputIsOperator = false;
    }
}

function calculate() {
    try {
        let expression = display.value;
        
        expression = expression.replace(/(\.)$/, '');

        let result = eval(expression);

        if (String(result).includes('.') && String(result).length > 10) {
             result = parseFloat(result.toFixed(8));
        }
        display.value = result;
        lastInputIsOperator = false;
    } catch (e) {
        display.value = 'Ошибка';
        lastInputIsOperator = false;
    }
}