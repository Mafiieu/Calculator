function add(a, b) {
    return a + b
}
function subtract(a, b) {
    return a - b
}
function multiply(a, b) {
    return a * b
}
function divide(a, b) {
    if (b === 0) return
    return a / b
}

function round(n) {
    return Number(n.toPrecision(10))
}

let firstNumber
let secondNumber
let operator

function operate(a, ope, b) {
    switch (ope) {
        case "+":
            return add(a, b)

        case "-":
            return subtract(a, b)

        case "*":
            return multiply(a, b)

        case "/":
            return divide(a, b)


        default: return "wrong operator"

    }
}

let numbers = document.querySelectorAll('.number')
let display = document.querySelector('.display')
let currentNumber = ""
numbers.forEach(number => {
    number.addEventListener('click', () => {
        currentNumber += number.textContent
        display.textContent = currentNumber
    })
});

let clear = document.querySelector('.clear')
clear.addEventListener('click', () => {
    firstNumber = undefined
    secondNumber = undefined
    operator = undefined
    currentNumber = ""
    display.textContent = "0"
})

let opes = document.querySelectorAll('.operator')
opes.forEach(ope => {
    ope.addEventListener('click', () => {
        if (currentNumber !== "") {
            if (firstNumber !== undefined && operator !== undefined) {
                secondNumber = Number(currentNumber)
                if (secondNumber === 0 && operator === "/") {
                    alert('error can t divivde by 0')
                    currentNumber = ""
                    display.textContent = "0"
                    return
                }
                firstNumber = operate(firstNumber, operator, secondNumber)
                operator = ope.textContent
                firstNumber= round(firstNumber)
                display.textContent = firstNumber
                currentNumber = ""
            }
            else if (operator === undefined) {
                firstNumber = Number(currentNumber)
                operator = ope.textContent

                currentNumber = ""
            } else {
                operator = ope.textContent
            }
        } else if (firstNumber !== undefined) {
            operator = ope.textContent
        }
    })
})

let equal = document.querySelector('.equal')

equal.addEventListener('click', () => {
    if(firstNumber=== undefined || operator === undefined || currentNumber ==="")return
    secondNumber = Number(currentNumber)
    if (secondNumber === 0 && operator === "/") {
        alert('error can t divivde by 0')
        currentNumber = ""
        display.textContent = "0"
        return
    }
     firstNumber = operate(firstNumber, operator, secondNumber)
     firstNumber = round(firstNumber)
    display.textContent = firstNumber
    
    secondNumber = undefined
    operator = undefined
    currentNumber = ""

})
