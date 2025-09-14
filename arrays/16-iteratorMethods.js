const students = ['Alice','Andreas','Andreas','Bob','Costas']

students.forEach(function(stud,index) {
  console.log(stud,index)
})

let filtered = students.filter(student => student === 'Andreas')
console.log(filtered)

let mapped = students.map(student => "student:" + student)
console.log(mapped)

const numbers = [1,6,9,12]
let sum = numbers.reduce((total,val) => total + val,0)
console.log(sum)

function createCounter2() {
  let count = 0
  return {
    increment: function() {
      count++
      return count
    },
    getCount: function() {
      return count
    }
  }
}
const counter2 = createCounter2()
console.log(counter2.increment())
console.log(counter2.getCount())

students.forEach(function(val, _, arr) {
  console.log(val, arr)
})

students.forEach(function(val, index, arr) {
  console.log(val, index, arr)
})