const store = `[
  { "id": "pro4vog",
    "fields": {
      "company": "ikea",
      "colors": ["#FF1234", "#222"],
      "featured": true,
      "price": 990,
      "genre": "white-black-chair"
    }
  },
  { "id": "pro4vpr",
    "fields": {
      "company": "ikea",
      "colors": ["#AB199", "#222"],
      "featured": true,
      "price": 880,
      "genre": "black-black-chair"
    }
  }]`

console.log(JSON.parse(store))

// Εκτύπωση μόνο του πεδίου "colors" για κάθε αντικείμενο
console.log(parsedStore[0].fields.colors); // ["#FF1234", "#222"]
console.log(parsedStore[1].fields.colors); // ["#AB199", "#222"]
