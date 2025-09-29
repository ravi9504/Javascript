/* 
function add(number1, number2){       // here number1 and number2 is parameter 
   console.log(number1+number2);
}
add()
add(4,5)                // here 4,5 is arguments
add(4,"5")
add(4,undefined)
add(4,null)
const result= add(2,3)
console.log(result);   // undefined     since in function we do not return any value so that no value is stored in result that's why it gives undefined
*/
/*
function multiply(number1,number2){
  return number1*number2
}
const result=multiply(4,5)
console.log(result);

function logInuserMessage(username="sam"){
   if(!username){
      console.log("Please enter the username");
   }
   else{
      console.log(`${username} just logged in`);
   }
}
logInuserMessage("Ravi")
*/

const user={
   username: "ravi",
   product: "bag",
   price: 999
}
function cart(anyObject){
   console.log(`${anyObject.username} bought ${anyObject.product} of ${anyObject.price}`);
}
cart(user)
cart({
   username:"ravi123",
   price: 2222,
   product: "Jeans"
})
function calcCartprice(...num){ 
   return num              //   [ 200, 300, 400, 1000 ]  
}
function calcCartprice(val1,val2,...num){ 
   return num                  //   [ 400, 1000 ]
}
console.log(calcCartprice(200,300,400,1000));       // [ 200, 300, 400, 1000 ]   ,  [ 400, 1000 ]     it gives all prices in array
const getArray=[200,300,400]
function secondElement(anyArray) {
   return anyArray[1]
}
console.log(secondElement(getArray)); 
console.log(secondElement([
   2,3,4,5,6,7
]));