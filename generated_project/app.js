// Cache DOM elements for later use
// Selecting the calculator display input
const display = document.getElementById('display');

// Selecting all buttons with the class 'btn'
const buttons = document.querySelectorAll('.btn');

// Selecting digit buttons (class 'digit')
const digitButtons = document.querySelectorAll('.digit');

// Selecting operator buttons (class 'operator')
const operatorButtons = document.querySelectorAll('.operator');

// Selecting the equals button
const equalsButton = document.getElementById('btn-equals');

// Selecting the clear button
const clearButton = document.getElementById('btn-clear');

// Variables to store the first operand and the selected operator
let firstOperand = null;
let currentOperator = null;

// Add click event listeners to each digit button
// When clicked, the button's data-value attribute is appended to the display's current value
digitButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    // Ensure the button has a data-value attribute
    const value = btn.dataset.value;
    if (value !== undefined) {
      // Append the value to the existing display content
      display.value = `${display.value}${value}`;
    }
  });
});

// Add click event listeners to each operator button
// When clicked, store the first operand, the operator, and clear the display for the second operand
operatorButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    // Parse the current display value as a floating‑point number
    const value = parseFloat(display.value);
    // Store the operand only if it is a valid number; otherwise default to 0
    firstOperand = Number.isNaN(value) ? 0 : value;
    // Store the operator from the button's data-operator attribute
    currentOperator = btn.dataset.operator;
    // Clear the display to allow entry of the second operand
    display.value = '';
  });
});

// Add click event listener to the equals button
// When clicked, read the second operand, perform the stored operation, handle division by zero,
// update the display with the result, and reset stored values.
equalsButton.addEventListener('click', () => {
  // Parse the second operand from the display; default to 0 if invalid
  const rawSecond = parseFloat(display.value);
  const secondOperand = Number.isNaN(rawSecond) ? 0 : rawSecond;

  let result;

  if (currentOperator && firstOperand !== null) {
    switch (currentOperator) {
      case '+':
        result = firstOperand + secondOperand;
        break;
      case '-':
        result = firstOperand - secondOperand;
        break;
      case '*':
        result = firstOperand * secondOperand;
        break;
      case '/':
        // Handle division by zero
        if (secondOperand === 0) {
          result = 'Error';
        } else {
          result = firstOperand / secondOperand;
        }
        break;
      default:
        // Fallback: just show the second operand
        result = secondOperand;
    }
  } else {
    // No operator selected – just display the current value
    result = secondOperand;
  }

  // Update the display with the computed result (or error message)
  display.value = result;

  // Reset stored operand and operator for the next calculation
  firstOperand = null;
  currentOperator = null;
});

// Add click event listener to the clear button
// When clicked, reset the display and clear any stored operand/operator
clearButton.addEventListener('click', () => {
  display.value = '';
  firstOperand = null;
  currentOperator = null;
});

// Optional keyboard support: map key presses to button actions
// Numeric keys (0-9) and '.' are treated as digit button clicks
// Operator keys (+, -, *, /) trigger the corresponding operator button
// Enter (or NumpadEnter) triggers the equals button
// Escape triggers the clear button

document.addEventListener('keydown', (event) => {
  const { key } = event;

  // Handle digits and decimal point
  if (/^[0-9.]$/.test(key)) {
    // Find the digit button with matching data-value
    const btn = Array.from(digitButtons).find((b) => b.dataset.value === key);
    if (btn) {
      btn.click();
      event.preventDefault();
    }
    return;
  }

  // Handle operators
  if (['+', '-', '*', '/'].includes(key)) {
    const btn = Array.from(operatorButtons).find((b) => b.dataset.operator === key);
    if (btn) {
      btn.click();
      event.preventDefault();
    }
    return;
  }

  // Handle Enter / NumpadEnter for equals
  if (key === 'Enter' || key === 'NumpadEnter') {
    equalsButton.click();
    event.preventDefault();
    return;
  }

  // Handle Escape for clear
  if (key === 'Escape') {
    clearButton.click();
    event.preventDefault();
  }
});

// UI Responsiveness: Adjust font sizes based on viewport width
function adjustFontSizes() {
  const vw = window.innerWidth;
  // Base font size for a reference width (e.g., 400px). Adjust proportionally.
  const baseWidth = 400;
  const scale = vw / baseWidth;
  // Clamp the scale to reasonable bounds to avoid overly large or tiny text.
  const clampedScale = Math.min(Math.max(scale, 0.8), 1.5);

  // Compute font sizes (in rem) – you can tweak these base values as needed.
  const displayFontSize = (1.5 * clampedScale).toFixed(3) + 'rem'; // base 1.5rem
  const buttonFontSize = (1.2 * clampedScale).toFixed(3) + 'rem'; // base 1.2rem

  // Apply to the calculator display (assumed to have class 'calculator-display')
  const displayElement = document.querySelector('.calculator-display');
  if (displayElement) {
    displayElement.style.fontSize = displayFontSize;
  }

  // Apply to all buttons with class 'btn'
  buttons.forEach((btn) => {
    btn.style.fontSize = buttonFontSize;
  });
}

// Initial adjustment and bind to resize event
adjustFontSizes();
window.addEventListener('resize', adjustFontSizes);

// Exporting (if using modules) – otherwise these globals can be accessed elsewhere
export { display, buttons, firstOperand, currentOperator };
