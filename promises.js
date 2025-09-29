/* 
const promiseOne=new Promise(function(resolve,reject){
   setTimeout(function(){
      console.log('Ravi')
       resolve()
   },1000)
  
})
promiseOne.then(()=>{
   console.log('Is a student')
})

new Promise(function(resolve,rejecct){
   console.log('Async task 2')
   resolve()
})
.then(()=>{
   console.log('is completed')
})

const promiseThree= new Promise(function(resolve,reject){
   setTimeout(function(){
      resolve({username:'Ravi', email:'ravi123@gmail.com'})
   })
})
promiseThree.then(function(user){
   console.log(user)
   console.log(user.username)
})


const promiseFour= new Promise(function(resolve, reject){
   setTimeout(function(){
      let error=false;
      if(!error){
         resolve({username:'Ravi', email:'ravi123@mail.com'})
      }
      else{
         console.log('ERROR: Something went wrong')
      }
      
   },1000)
})
promiseFour.then(function(user){
   console.log(user)
   return user.username
}).then(function(user){
   console.log(user)
})
promiseFour.catch((error)=>{
   console.log(error)
}).finally(()=>{
   console.log("The  promise is either rejected or resolved")
})

const promiseFive=new Promise(function(resolve,reject){
   setTimeout(function(){
      let error=true;
      if(!error){
         resolve({username:'Ravi', email:'ravi123@mail.com'})
      }
      else{
         console.log('ERROR: JS went wrong')
      }
      
   },1000)
});

async function consumepromiseFive(){
   try {
      const response= await promiseFive
      console.log(response)
   } catch (error) {
      console.log(error)
   }
}
consumepromiseFive()
async function getAllcarts() {
   try {
      const response= await fetch('https://api.github.com/users/hiteshchoudhary')
      // console.log(response)   // this is in string thats why the output does not match our desire 
      const data= await response.json()  // this is used to convert string to object
      console.log(data)
      console.log(data.followers
      )
   } catch (error) {
      console.log('E: ',error)
   }
}
getAllcarts()
*/

fetch('https://api.github.com/users/hiteshchoudhary')
.then((response)=>{
   // console.log(response)
   return response.json();
})
.then((data)=>{
   console.log(data.followers)
})
.catch((error)=>{
   console.log(error)
})
