

describe('suit of tests for the function centsToDecimal', function(){
    it('Should convert a value from cents to a number with 2 decimals', function(){
        expect(centsToDecimal(105)).toBe(1.05);
        expect(centsToDecimal(20)).toBe(0.20);
        expect(centsToDecimal(579)).toBe(5.79);
    });

    it('Should return null, if invoked without any argument', function(){
        expect(centsToDecimal()).toBeNull();
    });

    it("Should return null, if invoked with an argument that is not a valid number", function () {
        expect(centsToDecimal("eleven")).toBeNull();
    });
});


