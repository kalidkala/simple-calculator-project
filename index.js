let formula = '';
let resultDisplayed = false;

function appendToDisplay(value) {
    const formulaDisplay = document.getElementById('formula-display');
    
    if (resultDisplayed) {
        formula = '';
        resultDisplayed = false;
    }
    
    formula += value;
    formulaDisplay.innerText = formula;
    
    updateResult();
}

function calculateResult() {
    try {
              const result = eval(formula);
        document.getElementById('result-display').innerText = result.toString();
        resultDisplayed = true; // Flag to indicate that result is displayed
        formula = ''; // Clear the formula after calculation
        document.getElementById('formula-display').innerText = '';
    } catch (error) {
        document.getElementById('result-display').innerText = 'Error';
        formula = ''; // Clear the formula on error
        document.getElementById('formula-display').innerText = '';
        resultDisplayed = false; // Reset the flag
    }
}

function clearDisplay() {
    formula = '';
    document.getElementById('formula-display').innerText = '';
    document.getElementById('result-display').innerText = '0';
}

