function mapObjectValues(obj, mappingFunction) {
  let result = {};
  
  for (let key in obj) {
      if (obj.hasOwnProperty(key)) {
          result[key] = mappingFunction(obj[key], key);
      }
  }
  
  return result;
}



const obj = { a: 1, b: 2, c: 3 };

const newObj = mapObjectValues(obj, (value) => value * 2);

console.log(newObj); 
