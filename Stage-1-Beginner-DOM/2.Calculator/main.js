let output = document.querySelector(".output");
let firstNum = null;
let operator = null;

// Append numbers instead of replacing
function updateDisplay(num) {
    output.innerText += num;
}

// Number buttons
function callZero(){ updateDisplay("0"); }
function callOne(){ updateDisplay("1"); }
function callTwo(){ updateDisplay("2"); }
function callThree(){ updateDisplay("3"); }
function callFour(){ updateDisplay("4"); }
function callFive(){ updateDisplay("5"); }
function callSix(){ updateDisplay("6"); }
function callSeven(){ updateDisplay("7"); }
function callEight(){ updateDisplay("8"); }
function callNine(){ updateDisplay("9"); }

// Operator buttons
function callAdd(){
    firstNum = Number(output.innerText);
    // operator = "add";
    output.innerText = "";
}

function callSubtract(){
    firstNum = Number(output.innerText);
    operator = "subtract";
    output.innerText = "";
}

function callMultiply(){
    firstNum = Number(output.innerText);
    operator = "multiply";
    output.innerText = "";
}

function callDivide(){
    firstNum = Number(output.innerText);
    operator = "divide";
    output.innerText = "";
}

// Equals button
function callequalsTo(){
    let secondNum = Number(output.innerText);
    let result;

    if(operator === "add") result = firstNum + secondNum;
    if(operator === "subtract") result = firstNum - secondNum;
    if(operator === "multiply") result = firstNum * secondNum;
    if(operator === "divide") result = secondNum !== 0 ? firstNum / secondNum : "Error";

    output.innerText = result;
    firstNum = null;
    operator = null;
}

// Clear
function callClear(){
    output.innerText = "";
    firstNum = null;
    operator = null;
}
