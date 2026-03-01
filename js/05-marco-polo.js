let isMarco = false
let isPolo = false
let s
for (let i = 1; i <= 100; i++) {
    if (!(i%3)) {
        isMarco = true
    } 
    if (!(i%5)) {
        isPolo = true
    }

        if (isMarco) {
            s = "Marco! "
        }  
        
        if (isPolo) {
            s = s + "Polo!"
        } else if (!isMarco) {
            s = i
        }

    console.log( s)
    
    isMarco = false
    isPolo = false
    s=""
}