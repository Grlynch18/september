

let display = document.getElementById('calc-display');
let currentInput = '';

function pressKey(key) {
    console.log('Button pressed:', key);
    if (key === 'AC') {
        currentInput = '';
        console.log('Cleared input');
    } else if (key === 'Del') {
        let oldInput = currentInput;
        currentInput = currentInput.slice(0, -1);
        console.log('Deleted last character:', oldInput, '->', currentInput);
    } else if (key === '=') {
        try {
            let expression = currentInput.replace(/%/g, '/100');
            let result = eval(expression);
            currentInput = result.toString();
            console.log('Evaluated expression:', expression, '=', result);
        } catch (err) {
            currentInput = 'Error';
            console.log('Error evaluating expression');
        }
    } else {
        let before = currentInput;
        currentInput += key;
        console.log('Appended key:', before, '+', key, '=', currentInput);
    }
    let displayElem = document.getElementById('calc-display');
    displayElem.value = currentInput;
    console.log('Display updated:', currentInput);
}