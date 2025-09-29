// function createuser(username,score){
//    this.username=username ,
//    this.score=score
// }
// createuser.prototype.increment= function(){
//    this.score++
// }
// createuser.prototype.printMe= function(){
//    console.log(`Price is ${this.score}`)
// }
// const chai= new createuser("chai",25)
// const tea= new createuser('tea',250)
// chai.increment()
// chai.printMe();




//


let heroPower= {
   thor:'hammer',spiderman:'sping',
   getSpiderPower:function(){
      console.log(`Spider power is ${this.spiderman}`)
   }
}
// Object.prototype.ravi= function(){
//    console.log(`Ravi is present in all objects`)
// }
// heroPower.ravi()





//Inheritance
const user={
   username:'Ravi'
}
const Teacher={
   makeVideo:true
}
const teacherAs={
   isAvailable: true
}
const teacherPa={
   makeAssign:'Js assignment',
   // __proto__:Teacher
}
// console.log(teacherPa.__proto__.makeVideo)

Teacher.__proto__=user

/*
// modernSyntax
Object.setPrototypeOf(Teacher,teacherPa)
const tech=Teacher.makeAssign   // here we inherit the property of other object with another object
console.log(tech)

const anotherusername= "Ravi    " 
String.prototype.truelength=function(){
   console.log(this);
   console.log(`The truelength is ${this.trim().length} and with space is ${this.length}`)
}
anotherusername.truelength()*/



const hero=['Thor', 'Spider']
Array.prototype.ravi=function(){
   console.log('Ravi says hello')
}
Object.prototype.Ravi=function(){
   console.log('Ravi is saying hello')
}

hero.ravi();
// heroPower.ravi()     // error   because this prototype is set to the array not to the object 
hero.Ravi()     // both get same output
heroPower.Ravi()  // both get same output