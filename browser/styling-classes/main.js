const container = document.getElementById('container')
container.innerHTML = '<p>Hello JS with CSS classes</p>'
const btn = document.getElementById('btn')
btn.addEventListener('click', function() {
  container.classList.toggle('container')
  container.classList.toggle('text-center')
})