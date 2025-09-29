function setUsername(username){
   this.username=username
   console.log('setUsername called')
}
function createUsername(username, password, email){
   setUsername.call(this,username);    // after using call and this as argument then the username is printed
   setUsername.call(this)    // undefined
   this.password=password
   this.email=email
}
const Ravi= new createUsername('Ravi','1234','rtrtr123@gmail.com')
console.log(Ravi)