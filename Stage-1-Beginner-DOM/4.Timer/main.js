let output = document.querySelector(".output");
let seconds = 0 ;
let minute = 0 ;
let hour = 0 ;
let inter = null ;


function callStart(){
        if (inter === null) {
        inter = setInterval(() => {
            if (minute == 59) {
                hour++;
                minute = 0 ;
                
            }
            if (seconds == 59  ) {
                minute ++ ;
                seconds = 0 ;
            }    
            output.innerHTML = `${hour} hrs : ${minute} mins : ${seconds} secs` ;
            seconds ++ ;
        }, 1000);
    }
}
    
function callStop(){
    clearInterval(inter) ;
    inter = null ;
}
function callReset(){
    clearInterval(inter);
    seconds = 0
    output.innerHTML = "00 hrs : 00 mins : 00 secs" ;
}