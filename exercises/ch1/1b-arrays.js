function newArray(arr) {
  let arr2 = []

  for (let row of arr) {
    for (let col of row) {
      arr2.push(col)
    }
  }
  return arr2
}

let nestedArray = [[1, 2], [4, 5], [6, 7]]
let arr = newArray(nestedArray)
console.log(arr)





