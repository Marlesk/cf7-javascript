const daysGR = ['Κυριακή', 'Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη', 'Παρασκευή', 'Σάββατο']
const monthsGR = ['Ιανουαρίου', 'Φεβρουαρίου', 'Μαρτίου', 'Απριλίου', 'Μαΐου', 'Ιουνίου', 'Ιουλίου', 'Αυγούστου', 'Σεπτεμβρίου', 'Οκτωβρίου', 'Νοεμβρίου', 'Δεκεμβρίου']
let notes = []
let count = 0

window.addEventListener('DOMContentLoaded', function() {
  this.setInterval(printGRDate, 1000)

  this.document.querySelector('#addNoteBtn').addEventListener('click', function() {
    onInsertHandler({
      noteId: count + 1, 
      noteValue: document.querySelector('#inputNote').value.trim(), 
      softDeleted: false
    }) 
  })

  this.document.querySelector('#inputNote').addEventListener('keyup', function(event) {
    if (event.key === 'Enter') {
      onInsertHandler({
        noteId: count + 1,
        noteValue: event.target.value.trim(),
        softDeleted: false
      })
    }
  })

})

function printGRDate() {
  const currentDate = new Date()
  const day = currentDate.getDay()
  const date = currentDate.getDate()
  const month = currentDate.getMonth()
  const year = currentDate.getFullYear()
  const hours = currentDate.getHours()
  const minutes = currentDate.getMinutes()
  const seconds = currentDate.getSeconds()

  const dayStr = daysGR[day]
  const monthStr = monthsGR[month]

  const dateStr = `${dayStr}, ${date} ${monthStr} ${year}`
  const timeStr = `${(hours < 10) ? '0': ''}${hours}:${(minutes < 10) ? '0': ''}${minutes}:${(seconds < 10) ? '0': ''}${seconds}`

  document.querySelector('#dateTxt').innerHTML = dateStr + '<br>' + timeStr
}

function onInsertHandler(data) {                                  // data is an object
  if (!data.noteValue) return                                     // noteValue === ''
  insertNote(data)
  reset()
}

function insertNote(note) {
  notes = [...notes, note]
  count++
  renderNotes()
}

function renderNotes() {
  const container = document.getElementById('notesWrapper')
  container.innerHTML = notes.map(note => 
    `<div id="${'noteTemplate' + note.noteId}" class="flex justify-between items-center px-[10px] py-[2px] border-b border-black">
        <div id="${'noteInfo' + note.noteId}" class="flex items-center">
          <input type="checkbox" id="${'noteCheck' + note.noteId}" onclick = "strikeThrough(${note.noteId})" class = "w-[25px] h-[25px] mr-[5px]" ${note.softDeleted ? 'checked' : ''}>
          <label id="${'noteTxt' + note.noteId}" for="${'noteCheck' + note.noteId}" class = "w-[200px] max-h-[150px] overflow-hidden leading-[1.2rem] break-worlds whitespace-normal text-base ${note.softDeleted ? 'line-through text-gray-500' : ''}"> ${note.noteValue} </label>
        </div>
        <button type="button" id="${'noteDelBtn' + note.noteId}" class = "w-[35px] h-[35px]" onclick = "deleteNote(${note.noteId})">
          X
        </button>
    </div>`).join("")
}

function strikeThrough(id) {
  notes = notes.map(note => 
    note.noteId === id ? {...note, softDeleted:!note.softDeleted} : {...note}
  )
  renderNotes()
}

function deleteNote(id) {
  notes = notes.filter(note => note.noteId !== id)
  renderNotes()
}

function reset() {
  document.querySelector('#inputNote').value = ""
}
