function commonElements(array1, array2) {
  let array = []
  for (let el of array2) {
    if (array1.includes(el) && !array.includes(el)) {
      array.push(el)
    }
  }
  return array
}

let arr1 = [8,8,5,6,3]
let arr2 = [6,5,8,6,9,3]
let comElem = commonElements(arr1,arr2)
console.log(comElem)