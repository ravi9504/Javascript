// In JavaScript, hoisting is the behavior where variable and function declarations are conceptually moved to the top of their scope before code execution.

console.log(one(5));
function one (num){
   return num+1;
}
// console.log(addTwo(8));
const addTwo=function(num){
   return num+2;
}
addTwo(8);
// addTwo cannot access before intialisation of addTwo as we do in "one" because addTwo is expression and one is function  