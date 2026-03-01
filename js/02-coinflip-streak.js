let coinFlip

do {
coinFlip = Math.round(Math.random())
    if (coinFlip) {
        console.log("Tails")
    } else {
        console.log("Heads")
    }

} while (!coinFlip)