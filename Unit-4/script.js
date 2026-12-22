// Separate function for each calculation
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
    // division by zero is not allowed
    if (b === 0) {
        return "Cannot divide by zero";
    } else {
        return a / b;
    }
}

// Takes the input values, calls the function and shows the result
function calculate(operation) {
    var value1 = document.getElementById("num1").value;
    var value2 = document.getElementById("num2").value;
    var result = document.getElementById("result");

    if (value1 === "" || value2 === "") {
        result.textContent = "Please enter both numbers";
        return;
    }

    var answer = operation(Number(value1), Number(value2));
    result.textContent = "Result: " + answer;
}

document.getElementById("addBtn").addEventListener("click", function () {
    calculate(add);
});

document.getElementById("subBtn").addEventListener("click", function () {
    calculate(subtract);
});

document.getElementById("mulBtn").addEventListener("click", function () {
    calculate(multiply);
});

document.getElementById("divBtn").addEventListener("click", function () {
    calculate(divide);
});
