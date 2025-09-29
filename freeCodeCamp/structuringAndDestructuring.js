                        // Destructuring of array 

// const AVG_TEMPERATURES={
//    today:70,
//    tommorrow:79.9
// }

//  function getTempOfTmrw(avgTemp){
//    "use strict"
//    const {tommorrow:tempOfTommorrow}=avgTemp;     // destructuring 
//    return tempOfTommorrow;
//  }
//  console.log(getTempOfTmrw(AVG_TEMPERATURES));


// Nested destructuring assignment 
/*
const LOCAL_FORECAST={
   today:{ max:45 , min:38},
   tommorrow:{max:40, min:30}
}

function getMaxOfTmrw(forecast){
   "use strict"
   const {tommorrow:{max:maxOfTmrw}}=forecast;
   return maxOfTmrw;
}
console.log(getMaxOfTmrw(LOCAL_FORECAST));


                               // Destructuring of array

const [z,x, ,y]= [1,2,3,4,5,6];
console.log(z,x,y);

let a =8, b=9;
(()=>{
   "use strict";
   [a,b]=[b,a]
})();
console.log(a);
console.log(b);



            // with rest operators

const source=[1,2,3,4,5,6,7,8,9,10];
function removeFirstTwo(list){
   const[ , ,...arr]=list;            // the two empty spaces separated by commas shows that it skip that two element of the array where the index no is empty
   return arr;
}
const arr=removeFirstTwo(source);
console.log(source);
console.log(arr);

*/

const stats={
   max:51.5,
   standard_deviation:5.3,
   median:32.5,
   mode:5,
   min:4,
   average:30
}
const half= (function(){
   return function half({min,max}){
      return (min+max)/2.0;
   }
})();
console.log(half(stats));
console.log(stats);