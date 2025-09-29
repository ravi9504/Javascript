/*
const coding =["js","ruby","java", "python","cpp"]
const values=coding.forEach((item)=>{
   console.log(item);
   return item;    // undefined
})
console.log(values);

//  for each loop does not return any value 




//              filter operation

const myNums=[1,2,3,4,5,6];
// const newNums=myNums.filter((nums)=>nums>4);    //   [ 5, 6 ]

const newNums=myNums.filter((nums)=>{
   nums>4;  // it gives empty array because whenever we give scope or curly braces we have to return the value......
   return nums>4;
})

console.log(newNums);



const books=[
   {
      title:'Book One', genre:'Fiction', publish:1981, edition:2004
   },
   {
      title:'Book Two', genre:'Non-Fiction', publish:1992, edition:2008
   },
   {
      title:'Book Three', genre:'History', publish:1999, edition:2007
   },
   {
      title:'Book Four', genre:'Non-Fiction', publish:1989, edition:2010
   },
   {
      title:'Book Five', genre:'Science', publish:2009, edition:2014
   },
   {
      title:'Book Six', genre:'Fiction', publish:1987, edition:2010
   },
   {
      title:'Book Seven', genre:'History', publish:1986, edition:1996
   },
   {
      title:'Book Eight', genre:'Science', publish:2011, edition:2016
   },
   {
      title:'Book Nine', genre:'Non-Fiction', publish:2000, edition:2025
   }
]

let userBooks= books.filter((bk)=>{
   return bk.genre==='History'
})
 userBooks= books.filter((bk)=>{
   return bk.publish<=2000;
 })
console.log(userBooks);


//             Map operation

const number=[1,2,3,4,5,6,7,8,9,10,11]
// let newNums=number.map((nums)=>nums+5);
const newNums=number.map((num)=>num*5)
                    .map((nums)=>nums+1)
                    .filter((num)=>num>=40)

                    // this is chaining
console.log(newNums);





//             Reduce operation

const nums=[1,2,3]
const myTotal= nums.reduce(function(acc,currvalue){
   console.log(`acc: ${acc} and currvalue: ${currvalue}`)
   return acc+currvalue
},0)
const tot=nums.reduce((acc, curr)=>acc+curr,0);
console.log(tot);

// Syntax of reduce 
/*
  const varName=arrName.reduce(function(accumulator,currenValue){
  return accumulator+currentValue}, initialValue)
  */

const shoppingCart=[
   {
      itemName:"js course",
      price:1999
   },
   {
      itemName:"python course",
      price:999
   },
   {
      itemName:"mobile dev course",
      price:6999
   },
   {
      itemName:"data science course",
      price:12999
   },
]
const priceToPay=shoppingCart.reduce((acc,item)=>(acc+item.price),0)
console.log(priceToPay)