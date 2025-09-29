// const randomNumberRange=(min, max)=> Math.floor(Math.random()*(max-min+1))+min;

// console.log(randomNumberRange(5,15)
// );


// increament number 

// higher order of arrow function

// this is used when argument is not defined or undefined...............  default parameter
// const increament= (function(){
//    return function increament(number, value=1){
//       return number+value;
//    }
// })();

// console.log(increament(5,4));
// console.log(increament(5));


const sum= (function(){
   // return function sum(x,y,z){
   //    const args=[x,y,z];
   return function sum(...args){         // this is rest operator which converts the varible argument in array............... and above two is replaced by this one line
      return args.reduce((a,b)=>a+b,0);
   };
})();

console.log(sum(4,5,6));
