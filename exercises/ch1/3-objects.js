function mapObjectKeys(obj,upperCaseFunction) {
  results = {}

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
       results[upperCaseFunction(key)] = obj[key]
    }
  }
  return results
}


let person = {
  name: "Maria",
  age: 30,
  city: "Athens"
}

const newObj = mapObjectKeys(person, key => key.toUpperCase())

console.log(newObj)