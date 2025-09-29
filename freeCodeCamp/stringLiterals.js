// const createPerson=(name, age, gender)=>({name, age, gender});    // this is optimize way of writing below code
/* 
const createPerson=(name,age,gneder)=>{
   return {
   name:name,
   age:age,
   gender:gender
   }
}
console.log("Ravi",20,"Male");


//                         Concise Declarative functions

const bicycle={
   gear:2,
   // setGear:function(newGear){
   setGear(newGear){
      "use strict";
      this.gear=newGear;
   }
};
bicycle.setGear(3);
console.log(bicycle.gear);


var SpaceShuttle=function(targetPlanet){
   this.targetPlanet=targetPlanet;
}
var zeus= new SpaceShuttle('Jupiter');
console.log(zeus.targetPlanet);
*/
// by class

class SpaceShuttle{
   constructor(targetPlanet){
      this.targetPlanet=targetPlanet;
   }
}
var zeus= new SpaceShuttle('Jupiter');
console.log(zeus.targetPlanet);