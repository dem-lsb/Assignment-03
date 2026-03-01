let coinFlip
let max_i 

max_i = parseInt(prompt("How many times to flip a coin? \nPlease enter numbers only")) 

while (isNaN(max_i)) {
max_i = parseInt(prompt("That was not a number, let's try again \nPlease enter numbers only")) 
}

for (let i = 0; i < max_i; i++) {
coinFlip = Math.round(Math.random())
    if (coinFlip) {
        console.log("Tails")
    } else {
        console.log("Heads")
    }
}