// class user{
//    constructor(username, password,email){
//       this.username=username;
//       this.password=password;
//       this.email=email;
//       console.log(this);
//    }

//    encryptPassword(){
//       return   `#20ajns%34%&6&*%4${this.password}abc`
//    }
//    changeUsername(){
//       return `${this.username.toUpperCase()}`
//    }
// }
// const ravi= new user('Ravi',2004,'mail123@gmail.com');
// console.log(ravi.encryptPassword());
// console.log(ravi.changeUsername());


// behind the scene

/*
const user = function(username,password,email){
   this.username=username;
   this.password=password;
   this.email=email;
}

user.prototype.encryptPassword= function(){
         return   `#20ajns%34%&6&*%4${this.password}abc`
}
user.prototype.changeUsername= function(){
       return `${this.username.toUpperCase()}`  
}

const tea= new user('Ravi',123,'ravi1233@gmail.com');
console.log(tea);
console.log(tea.encryptPassword());
console.log(tea.changeUsername());

*/



//                      INHERITANCE
/*
class user{
   constructor(username){
      this.username= username
   }
   logme(){
      console.log(`USERNAME is ${this.username}`)
   }
}

class teacher extends user{
   constructor(username, password, email){
      super(username);
      this.password=password
      this.email=email
   }
   addCourse(){
       console.log(`A new course is added by ${this.username}`)
   }
}

const chai= new teacher('Ravi' ,123, 'ravi123@gmail.com')
// console.log(chai.logme());        // its output is printed with undefined this is because chai.logme() print the output internally and return undefined and that return is printed by console.log(chai.logme())
// chai.addCourse();


const masalaChai= new user('masalachai');
// masalaChai.logme()
console.log(masalaChai)
console.log(masalaChai===chai)
console.log(chai instanceof teacher)
console.log(chai instanceof user)
console.log(masalaChai instanceof user)
console.log(masalaChai instanceof teacher)         //false
 const masalaChai2= new teacher('masalachai2', 2, 'masalachai@gmail.com')
 console.log(masalaChai2 instanceof teacher)   // true 
 console.log(masalaChai2 instanceof user)    // true
masalaChai2.logme()
*/





         //   Static properties

class user{
   constructor(username){
      this.username= username
   }
   logme(){
      console.log(`USERNAME is ${this.username}`)
   }

   static createId(){    // static keyword is used to stop to that work or to stop the access of that properties by the class or other class
      return `123`
   }
}
const ravi=new user('Ravi');
// console.log( ravi.createId())

class teacher extends user{
   constructor(username, email){
      super(username)
      this.email= email
   }
}
const android = new teacher('Android', 'and123@gmail.com')
android.logme();
// console.log(android.createId())
