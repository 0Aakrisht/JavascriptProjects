increment = document.querySelector(".increment");
decrement = document.querySelector(".decrement");
document = document.querySelector(".reset");
output = document.querySelector(".output");

output.innerHTML = 0 ;
let result = 0 ;
function callIncrement(){
    output.innerHTML = result ;
    result ++ ;
}

function callDecrement(){
    output.innerHTML == 0 ? "" : result -- ;
    if(result > 0){
        result -- ;
    }
}

function callReset(){
    output.innerHTML =  0 ;
}