const { addition, sub, mul, div } = require('./math')

test("addition function",()=>{
    expect(addition(11,8)).toBe(19)
})

test("Subtraction function",()=>{
    expect(sub(11,8)).toBe(3)
})

test("Multiplication function",()=>{
    expect(mul(11,8)).toBe(88)
})

test("Division function",()=>{
    expect(div(10,2)).toBe(5)
})  
math.test.js