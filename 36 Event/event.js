/*

//   Have to learn     

//             type, timestamp , defaultPrevented
//             target, toElement, srcElement, currentTarget
//              clientX, clientY, screenX, screenY
//               altKey, ctrlKey, shiftkey, keycode


// const images=document.querySelector('#images')





const sparrow= document.querySelector('#sparrow').addEventListener('click', function(e){
   console.log('Sparrow is clicked')
}, false)

// false or true is eventpropagation.. If it is false, then it goes inner node to outer node like above code print in console when sparrow is clicked......then firstly sparrow is clicked... then ul is clicked because sparrow is in ul 

images.addEventListener('click', function(e){
   console.log('ul is clicked')
}, true)
const sparrow= document.querySelector('#sparrow').addEventListener('click', function(e){
   console.log('Sparrow is clicked')
}, true)

// if eventPropagation is true.. then firstly outer node print then inner node print   propagation can also be stopped by using method stopPropagation().....

*/


//                                     By clicking remove the the element 

const images = document.querySelector('#images');
images.addEventListener('click', function(e){
   console.log('ul is clicked')
}, false)
const google= document.querySelector('#google')

google.addEventListener('click', function(e){
   console.log('google clicked')
   e.preventDefault();
})

images.addEventListener('click', function(e){
   console.log(e.target.tagName)   // this provides full list where  you target clicked

   if(e.target.tagName=='IMG'){
      let removeIt=e.target.parentNode
      removeIt.remove();
   }
})




// removeIt.parentNode.removeChild(removeIt);