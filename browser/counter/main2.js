let counter = 0
const btnDecr = document.getElementById('btnDecr')
const btnReset = document.getElementById('btnReset')
const btnIncr = document.getElementById('btnIncr')
let counterDom = document.getElementById('counter')

btnDecr.addEventListener('click', function() {
  counter--
  counterDom.innerHTML = counter
})

btnReset.addEventListener('click', function() {
  counter = 0
  counterDom.innerHTML = counter
})

btnIncr.addEventListener('click', function() {
  counter++
  counterDom.innerHTML = counter
})
