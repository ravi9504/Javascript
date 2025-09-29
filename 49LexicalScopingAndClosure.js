// function intit(value, pair){
//       this.value=value
//       this.pair=pair

//       function innerInit(){
//          console.log(` ${this.value}: ${this.pair}`)
//       }

//       innerInit()
// }

// intit('course',2)

// Above function darama is an example of lexical scoping. How it is... Let's take a look on above function here one function is _________init()_________   and in that function one more function ____innnerInit()______   which is called in that outer function only after calling that fucntion the data is stored in memory after finishing execution stack which help to excute in the outer loop






//                  Closure



function intit(){
      const name= 'Mozilla'
    function innerInit(){
         console.log(  `${name}`)
      }
      return innerInit()
}
 intit()

