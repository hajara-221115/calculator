let num1 = 8
let num2 = 2
document.getElementById("num1-el").textContent = num1
document.getElementById("num2-el").textContent = num2

// Create four functions: add(), subtract(), divide(), multiply()
let result = document.getElementById("sum-el")
let baseText = result.textContent
function add() {
    let add = num1 + num2
    result.textContent = baseText + add
    console.log(result.textContent)
}

function subtract() {
    let sub = num1 - num2
    result.textContent = baseText + sub
    console.log(result.textContent)
}


function multiply() {
    let mul = num1*num2
    result.textContent = baseText + mul
    console.log(result.textContent)
}


function divide() {
    let div = num1/num2
    result.textContent = baseText + div
    console.log(result.textContent)
}
// Call the correct function when the user clicks on one of the buttons
// Perform the given calculation using num1 and num2
// Render the result of the calculation in the paragraph with id="sum-el"

// E.g. if the user clicks on the "Plus" button, you should render
// "Sum: 10" (since 8 + 2 = 10) inside the paragraph with id="sum-el"



