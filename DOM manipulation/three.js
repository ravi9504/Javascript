function addlang(langName) {
   const li= document.createElement('li')
   li.innerHTML=`${langName}`   // it traverse full tree and it is not optimized
   document.querySelector('.language').appendChild(li)
}
addlang("Python")
addlang("Java")

function alang(lang){
   const li= document.createElement('li')
   li.appendChild(document.createTextNode(`${lang}`))  // it does not traverse full tree it simply add element in tree and it is optimized
   document.querySelector('.language').appendChild(li)

}
alang("C++")

// Edit  

const secondLang= document.querySelector("li:nth-child(2)");  // here we select full list so that we can't change on;ly text content if we do then <li>python</>   -> golang......... so we create an element and replace with it 
console.log(secondLang)
// secondLang.innerHTML="golang"
const newLi=document.createElement('li')
newLi.textContent="golang"
secondLang.replaceWith(newLi)



// edit 

const firstLang= document.querySelector("li:first-child")
firstLang.outerHTML="<li>Typescript</li>"

// remove   
const lasLang= document.querySelector("li:last-child")
lasLang.remove();