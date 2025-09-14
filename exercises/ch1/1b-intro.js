const cities = ['Athens', 'London', 'Paris']
cities.push('Berlin')
cities.forEach(city => console.log(city))

const user = {name : 'Maria', age : 30, city: 'Athens'}
console.log(`My name is ${user.name}. I am ${user.age} years old. I live in ${user.city}`)

const hello = (name) => console.log(`Hello, ${name}`)
hello(user.name)

const circle = (r) => (Math.PI * r**2).toFixed(2)
console.log(`Το εμβαδόν του κύκλου ισούται με ${circle(5)}`)

// function hello(name) {
//   console.log('Hello, ' + name)
// }

// function circle(r) {
//   return Math.PI * r**2
// }