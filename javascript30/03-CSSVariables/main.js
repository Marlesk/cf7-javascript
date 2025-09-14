const inputs = document.querySelectorAll('.controls input') //NodeList not Array

function handleUpdate() {
  const suffix = this.dataset.sizing || ''
  document.documentElement.style.setProperty(`--${this.name}`, this.value + suffix) 
  
  //document.documentElement.style.setProperty(propertyName, value);   
                                                                                      
}

 inputs.forEach(input => input.addEventListener('change', handleUpdate)) //slider

 inputs.forEach(input => input.addEventListener('mousemove', handleUpdate)) //mouse

