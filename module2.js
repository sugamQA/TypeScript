"use strict";
//suppose iwant to print value form another module 1st 
Object.defineProperty(exports, "__esModule", { value: true });
var modules_1 = require("./modules");
console.log(modules_1.xp);
(0, modules_1.myfun)();
var C = new modules_1.myclass(10, 20);
console.log(C.add());
