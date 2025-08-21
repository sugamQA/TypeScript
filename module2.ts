//suppose iwant to print value form another module 1st 

import { myclass, myfun, xp } from "./modules";

 console.log(xp);

 myfun();


var C=new myclass(10,20);
console.log(C.add());