const div= document.createElement('div')
console.log(div)
div.className="main"
div.id= "id";
div.style.backgroundColor="green";
div.setAttribute("title","generatedTitle")
div.style.padding="15px"
const addText= document.createTextNode("Documnet Learning");
div.innerHTML="What's up"
div.style.color="white"
document.body.appendChild(addText)
document.body.appendChild(div)






