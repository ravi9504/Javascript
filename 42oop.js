// const user= {
//    username:"Ravi",
//    age: 20,
//    signedIn: true,
//    getdetails: function () {
//       console.log("Got user details from database")
//       // console.log(this) 
//       /* {
//   username: 'Ravi',
//   age: 20,
//   signedIn: true,
//   getdetails: [Function: getdetails]
// } */
//       // console.log(`Got username without this throw error (username is not defined) and with this keywords${this.username}`)
//    }
// }
// console.log(user.username)
// console.log(username)       throw error that user is not defined due to scope properties
// console.log(this)            //        {}
// console.log(user.getdetails())

function user(username, age, signedIn){
   this.username=username
   this.age=age
   this.signedIn=signedIn
   return this
}
const userOne=new user("Ravi",20,true)
const userTwo= new user("Amar",23,false)
console.log(userOne)
console.log(userTwo)