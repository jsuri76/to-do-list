function calculator(n1, n2, operation){
    return operation(n1,n2)
}

function addition(n1,n2){
    console.log("Addition:",n1+n2)
}

function subtraction(n1,n2){
    console.log(Subtraction: ${n2-n1})
}

function multiply(n1,n2){
    console.log("multiplication:",n1*n2)
}

function divide(n1,n2){
    console.log("Division:", n1/n2)
}

calculator(6,7,addition)
calculator(6,7,subtraction)
calculator(6,7,multiply)
calculator(6,7,divide)
