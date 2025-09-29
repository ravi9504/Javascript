const clock= document.querySelector('#clock')

setInterval((time) => {
   let date= new Date()
   clock.innerHTML= date.toLocaleTimeString();
}, 1000);