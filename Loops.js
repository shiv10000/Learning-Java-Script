//Write a loop that calculates the sum of all the numbers from 1 to 5

let count = 5
let countdown = [];
while(count>0){
    countdown.push(count);
    count--;
}
console.log(countdown)

let i = 0;

while (countdown.length >= 0) {
  console.log(`Countdown ${countdown[i]}`);
  i++;
}