const people = [
  {name: 'Alice', age: 30},
  {name: 'Bob', age: 25},
  {name: 'Charlie', age: 35},
  { name: 'David', age: 22 },
  { name: 'Eve', age: 40 }
]

const peopleUnder30 = people.filter(person => person.age < 30)
console.log(peopleUnder30)

const peopleNames = peopleUnder30.map(person => person.name)
console.log(peopleNames)