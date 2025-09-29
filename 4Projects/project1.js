const buttons= document.querySelectorAll('.button');
// console.log(buttons)
document.querySelector('#purple').style.backgroundColor='purple'
const body= document.querySelector("body")
buttons.forEach(function (button){
   console.log(button);
   button.addEventListener('click', function(e){
      console.log(e)
      console.log(e.target)
      switch (e.target.id) {
         case 'grey':
           body.style.backgroundColor=e.target.id
            break;
         case 'black':
            body.style.backgroundColor=e.target.id
            break;
         case 'purple':
            body.style.backgroundColor=e.target.id
            break;
         case 'white':
            body.style.backgroundColor=e.target.id
            break;
         case 'yellow':
            body.style.backgroundColor=e.target.id
            break;   
      }
      // if(e.target.id==='grey'){
      //    body.style.backgroundColor=e.target.id;
      // }
      // if(e.target.id==='black'){
      //    body.style.backgroundColor=e.target.id;
      // }
      // if(e.target.id==='purple'){
      //    body.style.backgroundColor=e.target.id;
      // }
      // if(e.target.id==='white'){
      //    body.style.backgroundColor=e.target.id;
      // }
      // if(e.target.id==='yellow'){
      //    body.style.backgroundColor=e.target.id;
      // }
   })
});