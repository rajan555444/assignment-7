function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

function square(a) {
  return a * a;
}

function cube(a) {
  return a * a * a;
}

function getResult(operation) {
    const val1 = Number(document.getElementById('num1').value);
    const val2 = Number(document.getElementById('num2').value);
    let result;

    if (operation === 'add') {
        result = add(val1, val2);
    } else if (operation === 'subtract') {
        result = subtract(val1, val2);
    } else if (operation === 'multiply') {
        result = multiply(val1, val2);
    } else if (operation === 'divide') {
        result = divide(val1, val2);
    } else if (operation === 'square') {
        result = square(val1);
    } else if (operation === 'cube') {
        result = cube(val1);
    }

    alert("The result is: " + result);
}
