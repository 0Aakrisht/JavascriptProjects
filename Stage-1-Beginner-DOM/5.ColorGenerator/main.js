let colour = document.querySelector(".colour");
let hexText = document.querySelector(".hex-code");

function callGenerator() {
    
    let randomNum = Math.floor(Math.random() * 16777215);

    let hexCode = randomNum.toString(16);

    hexCode = hexCode.padStart(6, "0");

    colour.style.backgroundColor = `#${hexCode}`;

    hexText.textContent = `#${hexCode}`;
}
