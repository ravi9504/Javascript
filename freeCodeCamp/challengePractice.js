// var contacts=[
//    {
//       "firstName":"Ravi Raushan",
//       "lastName":"Rajput",
//       "number":"950437400",
//       "fvrt":["RCB","LSG","DC"]
//    },
//    {
//       "firstName":"Puran",
//       "lastName":"Bahadur",
//       "number":"7488479467",
//       "fvrt":["CSK"]
//    },
//    {
//       "firstName":"Mayank",
//       "lastName":"Saini",
//       "number":"7488545467",
//       "fvrt":[]
//    },
//    {
//       "firstName":"Pramurta",
//       "lastName":"Sinha",
//       "number":"7487899467",
//       "fvrt":["USA"]
//    },
//    {
//       "firstName":"Khushvender",
//       "lastName":"Singh",
//       "number":"7488123467",
//       "fvrt":["Rumours, Blasters"]
//    }
// ]

// function lookUpProfile(name,prop){
//    for(var i=0;i<contacts.length;i++){
//       if(contacts[i].firstName=== name){
//          return contacts[i][prop] || `No such property`;
//       }
//    }
//    return `No such contact`;
// }
// var data = lookUpProfile("Khushvender","lastName");
// var dataa = lookUpProfile("Main","lastName");
// var dataaa = lookUpProfile("Khushvender","middleName");
// console.log(data);
// console.log(dataa);
// console.log(dataaa);



// Next Challenges
/*

const result={
   success:["max-length", "no-amd","prefer-arrow-functions"],
   failure:["no-var","var-on-top","linebreak"],
   skipped:["id-blacklist","no-dup-keys"]
}

function makeList(arr){
   const resultDisplayArray=[];
   for(let i=0;i<arr.length;i++){
      resultDisplayArray.push(`<li class="text-warning"> ${arr[i]}</li>`)
   }
   return resultDisplayArray;
}
const resultDisplayArray=makeList(result.failure);
console.log(resultDisplayArray);




//             Next Challenge

function makeClass(){
   class vegetable {
      constructor(name){
         this.name=name;
      }
   }
   return vegetable;
}
const vegetable=makeClass();
const carrot= new vegetable('carrot');
console.log(carrot.name)





//               Getters and Setters

function makeClass(){
   class Thermostat{
      constructor(temp){
         this._temp=5/9*(temp-32);
      }
      get temperature(){
         return this._temp;
      }
      set temperature(updatedTemp){
         this._temp=updatedTemp;
      }
   }
   return Thermostat;
}

const Thermostat=makeClass();     // this makeclass function is going to return this thermostat object here
const thermos= new Thermostat(76);  // when we are instantiating an object we always use the new keyword in thermostat constructor we are passing 76
let temp= thermos.temperature;   // this line is going to use the getter, get temperature and it is going to return this._temp
thermos.temperature=26;   // this line is going to use the setter to set the temperature 
temp=thermos.temperature;  // in this line, the value is assignedd to temp variable 

console.log(temp);

*/

