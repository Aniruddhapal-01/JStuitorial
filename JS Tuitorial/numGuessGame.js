const min = 1;
const max = 100;
const answer = Math.floor(Math.random()*(max-min+1));

let attempts = 0;
let guess;
let running = true;

while(running==true){
    guess= window.prompt(`Guess a number between ${min} and ${max}`);
    guess=Number(guess);
    if(isNaN(guess)){
        window.alert("Please enter a valid number");
    }else if(guess < min || guess > max){
        window.alert("Please enter a valid number");
    }else{
        attempts++;
        if(guess<answer){
            window.alert("TOO LOW ! TRY AGAIN");
        }else if(guess > answer){
            window.alert("TOO HIGH! TRY AGAIN");
        }else{
            window.alert(`CORRECT! THE ANSWER WAS ${answer}. It took you ${attempts}  attempts`);
            running= false;
        }
    }
}