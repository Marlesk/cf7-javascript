const guessInput = document.querySelector('#guessInput')
const guessBtn = document.querySelector('#guessBtn')
const result = document.querySelector('#result')
const lowOrHigh = document.querySelector('#lowOrHigh')
const guesses = document.querySelector('#guesses')
const resultParas = document.querySelector('.resultParas')

let randomNumber = Math.floor(Math.random() * 100 + 1)
let guessCount = 1
let resetBtn


function checkGuess() {
  const userGuess =  Number(guessInput.value)
  guessInput.value = ''

  if (guessCount === 1) {
    guesses.textContent = 'Previous guesses: '
  }

  guesses.textContent = `${guesses.textContent} ${userGuess}`

  if (userGuess === randomNumber) {
    result.textContent = 'Congratulations! You got it right!'
    result.style.backgroundColor = 'green'
    lowOrHigh.textContent = ''
    setGameOver()
  }else if (guessCount === 10) {
    result.textContent = '!!!GAME OVER!!!'
    lowOrHigh.textContent = ''
    setGameOver()
  }else {
    result.textContent = 'Wrong!'
    result.style.backgroundColor = 'red'
    if (userGuess < randomNumber) {
      lowOrHigh.textContent = 'Last guess was too low!'
    } else  {
      lowOrHigh.textContent = 'Last guess was too high!'
    }
  }
  guessCount++
  guessInput.focus()
}

guessBtn.addEventListener('click', checkGuess)

function setGameOver() {
  guessInput.disaled = true
  guessBtn.disabled = true
  resetBtn = document.createElement('button')
  resetBtn.classList.add('btn','border', 'border-black', 'btn-sm', 'mb-4')
  resetBtn.textContent = 'Start new game'

  resultParas.appendChild(resetBtn)

  resetBtn.addEventListener('click',resetGame)
  
}

function resetGame() {
  guessCount = 1
  const resetParas = document.querySelectorAll('.resultParas p')
  
  for (const resetPara of resetParas) {
    resetPara.textContent = ''
  }

  resultParas.removeChild(resetBtn)
  
  guessInput.disabled = false
  guessBtn.disabled = false
  guessInput.value = ''
  guessInput.focus()
  result.style.backgroundColor = 'white'

  randomNumber =  Math.floor(Math.random() * 100 + 1)
  lowOrHigh.textContent = '' 
}


  
  

    



  


