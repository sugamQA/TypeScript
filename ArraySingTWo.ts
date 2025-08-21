//single dimentional array
// array declaration and initialization

var fruits1:string[]=["apple","mango","banana"];

//or

var fruits2:Array<string>; //declation
fruits2=["apple","mango","banana"] //initilization
console.log(fruits1);
console.log(fruits2);

//to store multi type means string and number

var value:(string | number)[]=["apple","2","banana"]
console.log(value);

//to read the data from aarray using index number

console.log(value[0]);
console.log(value[1]);
console.log(value[2]); //undefined

//read value for loop
// console.log("reading the elements using loop.......")

// for(var i=0;i<value.length;i++){
//     console.log(value[i]);
// }

// Two dimentional Arry 2D



console.log("two dimenstional Array=======>");
var myarray:number[][]=[   [10,20],[30,40],[50,60]  ] //using square bracket
console.log(myarray);


//================> 2d multi Arry

console.log("two dimenstional Array=======>");
var multiData:(number | string)[][]=[   [10,"xyz"],["abc",40]  ] //using square bracket
console.log(multiData);

//access 2d Array elements
console.log(multiData[0][0]);
console.log(multiData[0][1]);
console.log(multiData[1][0]);
console.log(multiData[1][1]);

//using for loop accessing
// console.log("accesing for loop===========>");
// for(var i=0;i<multiData.length;i++)  //accessing Rows
//     {
//     for(var j=0;j<multiData[i].length;j++) //accessing Colums
//     {
//    console.log(multiData[i][j]);
//     }
    
// }


console.log("accesing for loop with operator===========>");

for(var i in multiData) //o row
{
    for(var j in multiData[i])
    {
        console.log(multiData[i][j])
    }
}
