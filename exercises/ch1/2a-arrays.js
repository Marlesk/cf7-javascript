function subArray(array,n) {
  let newarray = []

  for (let i = 0; i < array.length; i+=n) {
    let el = array.slice(i,i+n)
    newarray.push(el)
  }
  return newarray
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
let chunkedArray = subArray(arr, 3)

console.log(chunkedArray)

