function newperson(obj,keys) {
  let results = {}

  keys.forEach(key => {
    if (obj.key !== undefined){
      results[key] = obj[key]
    }
  })
  return results
}



let person = {
  name: "Maria",
  age: 30,
  city: "Athens",
  profession: "Developer"
}

let keys = ["name", "city"]

let newobject = newperson(person,keys)
console.log(newobject)