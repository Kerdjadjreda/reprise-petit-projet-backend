const clc = require("cli-color");


function randomNumber(min = 1, max = 10) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

function sayBanane() {
    let number = randomNumber()
    let word = "yuhi"
    
    console.log(`le mot sera répété ${number} fois`)
    for (let i = 0; i < number; i++) {
        const adjustNmbr = i+1
        if(adjustNmbr <= 5){
            console.log(adjustNmbr + " " + clc.blue(word))
        }else if(adjustNmbr >= 6){
            console.log(adjustNmbr + " " + clc.yellow(word))
        }
        
    };
    return number, word;
}
sayBanane()
//console.log(randomNumber(1, 10));


module.exports = { sayBanane };