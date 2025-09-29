console.log(Math.PI)
Math.PI=4
console.log(Math.PI)      // this can't be changed 

            // WHY

// const descriptors=Object.getOwnPropertyDescriptor(Math.PI)     // this gives undefined
// const descriptor=Object.getOwnPropertyDescriptor(Math,"PI")
// console.log(descriptor)
// {     this is the output
//   value: 3.141592653589793,
//   writable: false,
//   enumerable: false,
//   configurable: false
// }

// const chai={
//    name:'Masala Chai',
//    price:250,
//    isAvailble:true
// }

// console.log(chai)

// const get=Object.getOwnPropertyDescriptor(chai,"name")
// console.log(get)
// Object.defineProperty(chai,'name',{
//    writable:false,
//    enumerable:false
// })
// chai.name='Ginger Chai'
// console.log(chai.name)   // we can also do with our object like Math.PI object

// for (const [key,value] of Object.entries(chai)) {    // with only chai it throws error so we have to use   Objecct.entries(chai)
//    console.log(`${key}:${value}`)
// this is output without enumerable:false mean enumerable:true
// name:Masala Chai
// price:250
// isAvailble:true


// this is the output after enumerable:true      As we can see below there is no name Properties because of enumerable false so it can't be iterable

// price:250
// isAvailble:true
// }



const chai={
   name:'Masala Chai',
   price:250,
   isAvailble:true,

   orderChai: function(){
      console.log('Chai is ordered')
   }
}

for (const [key,value] of Object.entries(chai)) {
   // console.log(`${key}: ${value}`)
   // output 
//    name: Masala Chai
// price: 250
// isAvailble: true
// orderChai: function(){
//       console.log('Chai is ordered')
//    }


// Now we don't want function so 
if(typeof value !== 'function'){
   console.log(`${key}: ${value}`)
   // this is the output
//    name: Masala Chai
// price: 250
// isAvailble: true
}
}