const [a, b] = [1, 2] // array destructure

const person = {
  firstname: "Alice",
  age: 25,
  city: "Athens"
}

const { firstname, age, city } = person // object destructure
console.log(firstname, age, city)

const person2 = {
  firstname: "Alice",
  age: 25
}

const { firstname: first, age: newAge, city: myCity = "Toronto"} = person2
console.log(first, newAge, myCity)


