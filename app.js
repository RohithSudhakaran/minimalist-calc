function getHistory(){
    return document.getElementById("history-value").innerText;
}

//alert(getHistory());

function printHistory(num){
    document.getElementById("history-value").innerText = num;
}

function getOutput(){
    return document.getElementById("output-value").innerText;
}

function printOutput(num){
    document.getElementById("output-value").innerText = num;
}

function getFormattedNumber(num){
    if(num == "-"){
        return "";
    }
    var n = Number(num);
    var value = n.toLocaleString("en");
    return value;
}

function reverseNumberFormat(num){
    return Number(num.replace(/,/g, ''));
}

//printOutput("12345678");

// Calculator logic using data-value attributes
const operatorBtns = document.querySelectorAll('.operator');
const numberBtns = document.querySelectorAll('.number');

let currentHistory = "";

function isOperator(char) {
    return ['+', '-', '*', '/'].includes(char);
}

operatorBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const value = btn.getAttribute('data-value');
        if (value === 'C') {
            currentHistory = "";
            printHistory("");
            printOutput("");
        } else if (value === 'CE') {
            let output = getOutput();
            if (output) {
                output = output.slice(0, output.length - 1);
                printOutput(output);
            }
        } else if (value === '%') {
            let output = getOutput();
            if (output && !isNaN(output)) {
                let percent = parseFloat(output) / 100;
                printOutput(percent.toString());
            }
        } else {
            let output = getOutput();
            let history = currentHistory;
            if (output === "" && history !== "") {
                if (isOperator(history[history.length - 1])) {
                    history = history.substring(0, history.length - 1);
                }
            }
            if (output !== "" || history !== "") {
                output = output === "" ? output : output;
                history = history + output;
                if (value === "=") {
                    try {
                        let result = eval(history);
                        if (result === Infinity || result === -Infinity || isNaN(result)) {
                            printOutput("Error");
                        } else {
                            printOutput(result);
                        }
                        printHistory("");
                        currentHistory = "";
                    } catch (e) {
                        printOutput("Error");
                        printHistory("");
                        currentHistory = "";
                    }
                } else {
                    // Prevent multiple operators in a row
                    if (history.length > 0 && isOperator(history[history.length - 1])) {
                        history = history.slice(0, -1);
                    }
                    history = history + value;
                    printHistory(history);
                    printOutput("");
                    currentHistory = history;
                }
            }
        }
    });
});

numberBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const value = btn.getAttribute('data-value');
        let output = getOutput();
        // Decimal point logic
        if (value === '.') {
            if (output.includes('.')) return;
            if (output === "") {
                printOutput('0.');
            } else {
                printOutput(output + '.');
            }
        } else {
            // Prevent multiple leading zeros
            if (output === "0" && value === "0") return;
            if (output === "0" && value !== ".") {
                printOutput(value);
            } else {
                printOutput(output + value);
            }
        }
    });
});

// Dark/Light Mode Toggle
const toggleDark = document.getElementById('toggle-dark');
let isLight = false;
toggleDark.addEventListener('click', () => {
    isLight = !isLight;
    document.body.classList.toggle('light-mode', isLight);
    if(isLight) {
        toggleDark.textContent = '☾'; // moon for light mode
        toggleDark.setAttribute('aria-label', 'Switch to dark mode');
    } else {
        toggleDark.textContent = '☀'; // sun for dark mode
        toggleDark.setAttribute('aria-label', 'Switch to light mode');
    }
});
// Set initial icon
if(document.body.classList.contains('light-mode')) {
    toggleDark.textContent = '☾';
    toggleDark.setAttribute('aria-label', 'Switch to dark mode');
} else {
    toggleDark.textContent = '☀';
    toggleDark.setAttribute('aria-label', 'Switch to light mode');
}

// Add ARIA labels to calculator buttons for accessibility
const allButtons = document.querySelectorAll('.calculator button');
allButtons.forEach(btn => {
    if(btn.classList.contains('number')) {
        btn.setAttribute('aria-label', 'Number ' + btn.textContent.trim());
    } else if(btn.classList.contains('operator')) {
        let op = btn.textContent.trim();
        if(op === '=') op = 'equals';
        else if(op === 'C') op = 'clear';
        else if(op === 'CE') op = 'backspace';
        btn.setAttribute('aria-label', 'Operator ' + op);
    }
});
