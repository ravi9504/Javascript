// for of 

const arr=[1,2,3,4,5];
for (const num of arr) {
   // console.log(num);
}

const arr1=['str', 'str1','atr2'];
for (const String of arr1) {
   // console.log(String);
}

const greetings="Good Morning";
for (const greet of greetings) {
   // console.log(`Each char is ${greet}`);
}

//                               Maps
// it has unique value  . It stores the value in key value pair 
const map = new Map()
map.set('IN',"India")
map.set('USA',"United State Of America")
map.set('Fr',"France")
// console.log(map)

for (const [key,value] of map) {
   // console.log(key,':-' ,value)
}



//     for in  loop


const object={
   "js":"javascript"
}
for (const key in object) {
   // console.log(object[key]);    //javascript
}
for (const key in object) {
   // console.log(key);    //js
}


//            for each loop 


const coding =["js", "cpp","java", "rb"]
// coding.forEach(function(item) {
//    console.log(item);
// });
            //  above and below function is a callback function in which function is not there 

// // another way using arrow function
// coding.forEach((item)=>{
//    console.log(item);
// })


const myCoding=[
   {
      languageName:"Javascript",
      languageFile:"js"
   },
   {
      languageName:"Java",
      languageFile:"java"
   },
   {
      languageName:"Python",
      languageFile:"py"
   }
]

myCoding.forEach((item)=>{
   console.log(`Language ${item.languageName} has its file named ${item.languageFile}`);
})