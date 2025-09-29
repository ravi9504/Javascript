// var myArr=[
//    [
//    {
//       "name": "John",
//       "age": 30,
//       "city": "New York"
//    },
//    {
//       "name": "Jane",
//       "age": 25,
//       "city": "Los Angeles"
//    },
//    {
//       "name": "Mike",
//       "age": 35,
//       "city": "Chicago"
//    }
// ],
//    [
//    {
//       "name": "Alice",
//       "age": 28,
//       "city": "San Francisco"
//    },
//    {
//       "name": "Bob",
//       "age": 32,
//       "city": "Seattle"
//    },
//    {
//       "name": "Charlie",
//       "age": 29,
//       "city": "Boston"
//    }
// ]
// ]
// console.log(myArr[0][0].name); // Output: John
// console.log(myArr[1][2].city);
// // Output: Boston
// console.log(myArr[0][1].age); // Output: 25  

// var myObj = {
//    "employees": [
//       {
//          "name": "John",
//          "age": 30,
//          "city": "New York"
//       },
//       {
//          "name": "Jane",
//          "age": 25,
//          "city": "Los Angeles"
//       },
//       {
//          "name": "Mike",
//          "age": 35,
//          "city": "Chicago"
//       }
//    ],
// }
// console.log(object.keys(myObj)); // Output: ['employees']
// console.log(myObj.employees[0].name); // Output: John

// function multilpyAll(arr){
//    var product=1;
//    for(var i=0;i<arr.length;i++){
//       for(var j=0;j<arr[i].length;j++){
//          product*=arr[i][j];
//       }
//    }
// }

// var product= multilpyAll([[1,2],[3,4],[5,6,7]]);
// console.log(product);

const arr= [-1.2, 4, 5.4 , -75 , 55 , 3 , -3.2];
const squareList= (arr)=>{
   const squareInteger= arr.filter((num) => Number.isInteger(num) && num>0).map((num)=> num*num);
   return squareInteger;
}
console.log(squareList(arr));
