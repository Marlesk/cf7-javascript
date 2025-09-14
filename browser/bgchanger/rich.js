let color = undefined

window.addEventListener('DOMContentLoaded', function() {
  this.document.querySelector('#btn').addEventListener('click',function() {
    onclickMeClicked()
  })
})

function onclickMeClicked() {
  upadateBg()
}

/**
 * Model
 */
function upadateBg() {
  color = getBgColor()
  renderBg()
}

function getBgColor() {
  const letters = ['A', 'B', 'C', 'D', 'E', 'F']
  const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
  const hex = [...letters, ...digits]

  let randomColor = '#'
  for (let i = 0; i < 6; i++) {
    let randomHex = Math.floor(Math.random() * hex.length)
    randomColor += hex[randomHex]
  }

  return randomColor
}

/**
 * View - UI rendering
 */
function renderBg() {
  document.querySelector('#hex').innerHTML = color
  document.body.style.backgroundColor = color
}