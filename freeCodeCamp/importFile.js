// import { myVariable, myFunction  } from "./exportFile.js";
// console.log(myVariable);
// myFunction();

import * as module from "./exportFile.js";
console.log(module.myVariable);
module.myFunction();


import mydefaultValue from "./exportFile.js";
console.log(mydefaultValue);