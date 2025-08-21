//function overloading
// function add (a:number,b:number):number;
// function add (a:string,b:string):string;
// function add(a:any,b:any):any
// {
// return a+b;
// }
//    add(100,200);
//    console.log(add("welcome","John"));
function Greet(Greeting) {
    var name = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        name[_i - 1] = arguments[_i];
    }
    return Greeting + " " + name;
}
console.log(Greet("hello", "sugam"));
console.log(Greet("hello"));
console.log(Greet("hello", "sugam", "smith"));
