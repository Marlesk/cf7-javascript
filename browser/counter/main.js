const DEFAULT = 0
let counter = DEFAULT

window.addEventListener('load', function() {
  this.document.querySelector('#btnDecr').addEventListener('click',() => onDecreaseClicked)
  this.document.querySelector('#btnReset').addEventListener('click',onResetClicked)
  this.document.querySelector('#btnIncr').addEventListener('click',onIncreaseClicked)
})

/**
 * Handlers - Controller
 */

function onDecreaseClicked() {
  decreaseCounter()
}

function onResetClicked() {
  resetCounter()
}

function onIncreaseClicked() {
  increaseCounter()
}

/**
 * Model
 */

function decreaseCounter() {
  counter--
  render()
}

function resetCounter() {
  counter=0
  render()
}

function increaseCounter() {
  counter++
  render()
}

/**
 * View
 */

function render() {
  const counterDOM = document.querySelector('#counter')
  counterDOM.innerHTML = counter
  styleCounter(counterDOM)
}

function styleCounter(counterDOM) {
  counterDOM.classList.toggle('color-green', counter > 0)
  counterDOM.classList.toggle('color-red', counter < 0)
  counterDOM.classList.toggle('color-black', counter === 0)
}