const numbers = [2, 15, 8, 75, 25]

const doubleNumbers = numbers.map(x => x * 2)
console.log(doubleNumbers)

const evenNumbers = numbers.filter(x => x % 2 === 0)
console.log(evenNumbers)

const hasPositive = numbers.some(x => x > 0)
console.log(hasPositive)

const allPositive = numbers.every(x => x > 0)
console.log(allPositive)