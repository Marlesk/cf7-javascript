function getUniqueValues(arr) {
  let uniqueArray = [];

  arr.forEach(el => {
    // Αν το στοιχείο δεν υπάρχει ήδη στον νέο πίνακα, το προσθέτουμε
    if (!uniqueArray.includes(el)) {
      uniqueArray.push(el);
    }
  })
  return uniqueArray; 
}

  
let array = [1, 2, 3, 2, 4, 1, 5, 6, 3];
let uniqueArray = getUniqueValues(array);
console.log(uniqueArray);

