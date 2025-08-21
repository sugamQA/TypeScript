//Named Function

// function display()   //display name of function
// {
//     console.log("welcome to typescript");

// }
// display();   //call outside the function

//Named Function include parameter types and return type

// function sum(x:number,y:number):number  //two parameter x and y and return type number
// {
//     return x+y

// }
// var res = sum(100,200);
// console.log(res);   //300


//Anonymous Function

// var greeting = function ()
// {
//     console.log("Welcome to typescript");

// }
// //call the varibale

// greeting();


//anonomous function with parameter and return type

// var sum=function(x:number,y:number):number
// {
//     return x+y
// }
// var res=sum(200,300)
// console.log(res);

//Function paramenters**************

//   function Greet(greeting:string,name:string):string
//   {
//     return greeting +"  "+name;
//   }
//   var res=Greet("welcome","john")
//   // var res=Greet("welcome") //compilar error
//   console.log(res);

//******************************88
//optional parameters
//  function Greet(greeting:string,name?:string):string
//   {
//      return greeting +"  "+name;
//   }
//   var res=Greet("welcome","john")
//   var res=Greet("welcome") //optonal parameter by ?

//   console.log(res);


//Default/Parameters


 function Greet(name:string,greeting:string="hello",):string
  {
     return greeting +"  "+name;
  }
  //var res=Greet("John")// ok returns "hello John"
 //var res=Greet("John","welcome")// ok returns Welcome john"
  var res=Greet("Smith") //ok return "hello Smith"
  console.log(res)
  


  //Arrow Function

  //** fat Arrow Functiom */
  var sum=(x:number,y:number):number=>
  {
    return x+y;

  }
  console.log(sum(20,30));

//   //parameterless Arrow function

//   var Print=() =>{
//     console.log("hello")
//   }

//if the function body consist of only one statement 
//then no need for the curly bracket and return type
var sum=(x:number,y:number) => x+y;
console.log(sum(10,20));    //30



