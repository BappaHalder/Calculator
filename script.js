const number = document.querySelectorAll(".number")
const operator = document.querySelectorAll(".operator")
const display = document.querySelector("#display")
const equal = document.querySelector("#equal")
const allClear = document.querySelector("#allClear")
const clear = document.querySelector("#clear")
const decimal = document.querySelector("#decimal")
const percentage = document.querySelector("#percentage")
const plusMinus = document.querySelector("#plusMinus")

let operand1 = 0
let operand2 = 0
let result = 0
let oper = ""
let count = 0

number.forEach((item) => {
    item.addEventListener("click", () => {
        display.innerHTML += item.innerHTML
        console.log(item.innerHTML);

    })
})

operator.forEach((item) => {
    item.addEventListener("click", () => {
        operand1 = Number(display.innerHTML)
        oper = item.innerHTML
        display.innerHTML = ""
        console.log(operand1, oper)
    })
})

equal.addEventListener("click", () => {
    operand2 = Number(display.innerHTML)
    if (oper === "+") {
        result = operand1 + operand2
        display.innerHTML = result
        operand1 = result
        operand2 = ""
    }

    else if (oper === "-") {
        result = operand1 - operand2
        display.innerHTML = result
        operand1 = result
        operand2 = ""
    }

    else if (oper === "*") {
        result = operand1 * operand2
        display.innerHTML = result
        operand1 = result
        operand2 = ""
    }

    else if (oper === "/") {
        result = operand1 / operand2
        display.innerHTML = result
        operand1 = result
        operand2 = ""
    }

})

allClear.addEventListener("click", () => {
    display.innerHTML = ""
})

clear.addEventListener("click", () => {
    if (display.innerHTML === "Infinity" ||
        display.innerHTML === "-Infinity" ||
        display.innerHTML === "NaN"
    ) {
        display.innerHTML = ""
    }
    else {
        display.innerHTML = display.innerHTML.slice(0, -1)
    }
})


decimal.addEventListener("click", () => {
    if (count === 0) {
        display.innerHTML += decimal.innerHTML
        count++
    }
})

percentage.addEventListener("click", () => {
    if (display.innerHTML === "") {
        display.innerHTML = ""
    }
    else {
        display.innerHTML = display.innerHTML / 100
    }
})

plusMinus.addEventListener("click", () => {
    if (display.innerHTML === "") {
        display.innerHTML = ""
    }
    else {
        display.innerHTML *= -1
    }
})