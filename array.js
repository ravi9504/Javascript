//++++++++++++++++++++++++++++++++ Array ++++++++++++++++++++++++++
// Array Methods
const arr=[4,5,1]
arr.push(6)    // add 6 in array in last
arr.unshift(0)  // add 0 in array in first
console.log(arr)
const newArr= arr.join()
console.log(newArr)     // 0,4,5,1,6
console.log(arr)       //  [ 4, 5, 1 ]


//                  slice ,     splice
// const arr=[4,5,3,6,8]
// console.log(arr.slice(1,3))       //   [ 5, 3 ]         it doesnot manipulate original array and does not consider range during output 
// console.log(arr)       // [ 4, 5, 3, 6, 8 ]
// console.log(arr.splice(1,3))    // [ 5, 3,6 ]             it manipulate original array also consider last in range during output
// console.log(arr)     //[ 6, 8 ]



     //     ++++++++++++++++++++   Arrays part 2 +++++++++++++++++
// const marvel_heroes=['Ironman','SpiderMan','Stranger']
// const dc_heores=['flash','superman','batman']
// marvel_heroes.push(dc_heores)    // push method add array in other and added array is treated as a data       o/p
// console.log(marvel_heroes)         
/*   [
     'Ironman',
     'SpiderMan',
     'Stranger',
     [ 'flash', 'superman', 'batman' ]
   ]  */
// const newHeores=marvel_heroes.concat(dc_heores)    //  cocatenate method gives a new array in which two  arrays merged to an array 
// console.log(newHeores)      // o/p    [ 'Ironman', 'SpiderMan', 'Stranger', 'flash', 'superman', 'batman' ]
// const allHeros=[...marvel_heroes, ...dc_heores]     // spread operator can also be used to merge in this all element of the array (both) is treated as individual and in this more than TWO ARRAY can be merged
// console.log(allHeros)   //   o/p     [ 'Ironman', 'SpiderMan', 'Stranger', 'flash', 'superman', 'batman' ]

// const anotherArr=[4,5,6,[1,2,3],7,[12,15,[14,16]]]
// const anotherRealArray= anotherArr.flat(3)        // in bracket we give the count of nested level of array
// console.log(anotherRealArray)    // it removes all nested array and give all element in an array 
   /*  o/p   [
     4, 5,  6,  1,  2,
     3, 7, 12, 15, 14,
    16
  ]
    */

// console.log(Array.isArray("Hitesh"))                // o/p    false
// console.log(Array.from("hitesh"))               //  o/p     [ 'h', 'i', 't', 'e', 's', 'h' ]
// console.log(Array.from({name: "hitesh"}))       //  o/p    []       it gives empty because we have to notify that I require array of keys or value


// let s1= 100
// let s2= 200
// let s3= 300
// console.log(Array.of(s1,s2,s3))       // o/p   [ 100, 200, 300 ]