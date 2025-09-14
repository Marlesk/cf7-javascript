const initial = [1,2,3]
const copy = [...initial] //shallow copy
const extended = [0,...initial,4]
const chars = [..."Hello"]
console.log(initial,copy,extended,chars)