// class user{
//    constructor(email,password){
//       this.email= email
//       this.password=password
//    }
//    get password(){
//       return this._password.toUpperCase()
//    }
//    set password(value){
//       this._password=value.toUpperCase()
//    }
// }

// const ravi= new user('rr123@gmail.com','abc')
// console.log(ravi.password)




// // using function 

// function user(email,password){
//    this._email=email
//    this._password=password

//    Object.defineProperty(this,email,{
//       get: function (){
//          return this._email.toUpperCase()
//       },
//       set:function(value){
//          this._email=value.toUpperCase()
//       }
//    })
// }
// const chai= new user('rr123@gmail.com','123')
// console.log(chai._email)




// using object

const user={
   _email:'rr123@gmail.com',
   _password:123,

   get email(){
      return this._email.toUpperCase()
   },
   set email(value){
      this._email=value
   }
}

console.log(user.email)
const tea=Object.create(user)
console.log(tea.email)