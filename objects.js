'use strict'
// two types of objects :- object (literals and constructors)

/*
// Object literals  
const mySym = Symbol("key1");
console.log(typeof mySym);
const jsUsers= {
   name: "Ravi Raushan" ,
   age : 20,
   [mySym]: "mykey1" ,
   email: "raviraushan@gmail.com",
   UserName: {
      fullName: {
         firstName: "Ravi",
         middleName: "Raushan"
      }
   }
}
 // object can be reterived by two method 
 // 1st one 
 console.log(jsUsers.name);
 console.log(jsUsers["name"]);  // objects can be reterived by two methods but [] method is used for all the situation and . may not satisfy the situation sometimes................ square bracket with always double quote

//  console.log(jsUsers.UserName.fullName.middleName);
//  console.log(jsUsers[mySym]);
//  console.log(typeof jsUsers[mySym]);
 console.log(jsUsers);
 jsUsers.email="ravi@chatgpt"
 console.log(jsUsers.email);
//  Object.freeze(jsUsers)
//  jsUsers.email="ravi@microsoft"
//  console.log(Object.isFrozen(jsUsers.email))
 console.log(jsUsers.email);
 jsUsers.greeting= function () {
   console.log("Hello Js users")
 }
 console.log(jsUsers.greeting());
 jsUsers.greetingTwo= function(){
   console.log(`Hello Js Users ${this.name}`)
 }
 console.log(jsUsers.greetingTwo());

 */
/*
const tinder= new Object();
const tinder1={}
console.log(tinder);
console.log(tinder1);
 tinder.id= "ravi123"
 tinder.name="Ravi"
 tinder.isLogged= true
 console.log(tinder.id);
 /*
const obj1= {
   1:"a",  2:"b" , 3:"c" 
}
const obj2={
   4:"a" , 5:"b" ,6:"c"
}
const obj3= {obj1,obj2}
console.log(obj3)
const obj4= Object.assign(obj1, obj2)   //  in this line of code obj2 is merged in obj1 and return as a obj4
const obj5= Object.assign({},obj1, obj2)  // in this loc obj1 and 2 is merged in blank obj {} and return as a obj5
const obj6= {...obj1, ...obj2}    // separator operator
console.log(obj6);
console.log(obj4);

const arr = [
   {
      id: 1,
      email: "ravi@123"
   },
   {
      id: 1,
      email: "ravi@456"
   },
   {
      id: 1,
      email: "ravi@789"
   },
   {
      id: 1,
      email: "ravi@321"
   },
   {
      id: 1,
      email: "ravi@654"
   }
]
console.log(arr[0].email);
console.log(Object.keys(tinder));   // the data type of the output is array 
console.log(Object.values(tinder));  // its data type of output is also an array
console.log(Object.entries(tinder)); // it gives nested array in which each key-value pair has its own array     [ [ 'id', 'ravi123' ], [ 'name', 'Ravi' ], [ 'isLogged', true ] ]

console.log(tinder.hasOwnProperty("isLogged"));

*/

// Object de-Structuring 

const course={
   name: "Js in hindi",
   courseInstructor: "hitesh",
   price: 999
}

console.log(course.courseInstructor);
// If we have to write many times then it is too boring to write course.courseInstructor  that's why we use object de-structuring

const {courseInstructor}= course
console.log(courseInstructor);
// We can change it also  like: 
const {courseInstructor: instruc}= course
console.log(instruc);

// array can also be de-strucutred