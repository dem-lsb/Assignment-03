let max_i 

max_i = parseInt(prompt("Enter a starting number? ")) 

while (isNaN(max_i)) {
max_i = parseInt(prompt("That was not a number, let's try again \nPlease enter numbers only")) 
}

for (i= max_i; i >=0; i--) {
      console.log(i)
}