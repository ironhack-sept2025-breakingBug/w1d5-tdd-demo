
// Converts a value from cents to a floating point number with 2 decimals
function centsToDecimal(amount){

    if(typeof amount !== "number" ){
        return null
    }
    
    return amount / 100;
}

