'use strict'                 // it is used so that the written code is treated as newer version of javascript
// let age = 23;
// let ageString= String(age);   // conversion of number to string 
// console.log(age)
// console.log(typeof age)
// console.log(ageString)
// console.log(typeof ageString)


// let space=""
// let spInt=Number(space)
// let boolsp= Boolean(space)
// console.log(boolsp)
// console.log(typeof boolsp)
// console.log(space)
// console.log(spInt)
// console.log(typeof space)
// console.log(typeof spInt)



// String 
/*
const string = new String('ravi-raushan')
console.log(string)           // [String: 'ravi raushan']
const anotherString= string.slice(0,4);
console.log(anotherString)    //ravi
console.log(anotherString.toUpperCase())  // RAVI
console.log( string.substring(0,7))   //ravi ra
console.log(string.slice(-8,4))
const newStri= "          ravi          ";  
console.log(newStri)          //ravi
console.log(newStri.trim())    // ravi
const url= "https://hitesh.com/hitesh%20choudhary"
console.log(url.replace('%20', '-'))
console.log(url.includes('hitesh'))
console.log(string.split('-'))
*/
                // Number and Maths
/*
const score =400
console.log(score)    // 400
const balance= new Number(100)
console.log(balance)   //[Number: 100]
console.log(score)     // 400
console.log(balance.toString().length)   //3
console.log(balance.toFixed(1));         // 100.0
console.log(balance.toFixed(2));        //100.00
const number = 234.3438
console.log(number.toPrecision(3));    // 234
const hundreds = 1000000000
console.log(hundreds.toLocaleString())
console.log(hundreds.toLocaleString('en-IN'))
*/
//+++++++++++++++++++++++ Math +++++++++++++++++ 
/*
console.log(Math.abs(-4)); // 4
console.log(Math.round(4.6));    // 5
console.log(Math.round(4.2));    // 4
console.log(Math.ceil(4.2));  // 5
console.log(Math.ceil(4.9));  // 5
console.log(Math.floor(4.9));  // 4
*/
/*
console.log(Math.random());   //  0.33063914656752913
console.log(Math.random()*10 +1); // +1 is used so that o.41 or any case will be deducted
console.log(Math.trunc(Math.random()*20 +1))
*/

//               Date and time
/*   
let date=new Date();
console.log(date.toString());     //Mon Feb 10 2025 20:29:28 GMT+0530 (India Standard Time)
console.log(date.toDateString());   //Mon Feb 10 2025
console.log(date.toLocaleString());   //  10/2/2025, 8:29:28 pm
console.log(typeof date)  //object
*/
// let myCreatedDate= new Date(2025,0,10)
// console.log(myCreatedDate.toDateString())     // Fri Jan 10 2025

// let myCreatedDate= new Date(2025,0,10,5,3)
// console.log(myCreatedDate.toDateString()) 
let newDate = new Date()
// console.log(newDate)
// console.log(newDate.getMonth()+1)
// console.log(newDate.getFullYear())
// console.log(newDate.getDay())

console.log(newDate.toLocaleString('default',{
   weekday:"long"
   
}))