const arr = [2,2,3,2,5,2]

const deleteBackwards = (arr,val) => {
  if (!arr) return
  let i = arr.length 
  while (i--) { // το i πρωτα συγκρίνεται αν είναι > 0 και μετά μειώνεται κατά 1, το i-- μειώνει το i μετά τη σύγκριση
    if (arr[i] === val) {
      arr.splice(i,1)
    }
  }
}

deleteBackwards(arr,2)
console.log(arr)