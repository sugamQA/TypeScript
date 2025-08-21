//if condition 
var x = 200;
var y = 200;
var bool = true;
if (x == y) {
    console.log(bool);
}
else {
    console.log("false");
}
// person Age
var person_Age = 20;
if (person_Age >= 20) {
    console.log("can vote");
}
else {
    console.log("cannot vote !!!");
}
//check the number is even or odd
//tips if remainder 0 then even
var num = 10;
if (10 / 2) {
    console.log("the number is even");
}
else {
    console.log("the number is odd");
}
//largest of three number 
var num1 = 10;
var num2 = 20;
var num3 = 30;
if (num1 > num2 && num1 > num3) {
    console.log("num1 is largest");
}
else if (num2 > num1 && num2 > num3) {
    console.log("num2 is largest");
}
else {
    console.log("c is largest num");
}
//ternary operator largest of two number usig ternary operator
var f = 40;
var g = 50;
f > g ? console.log("'f is largest") : console.log("g is largest");
//if else statement 1=sunday 2=monday
// var weekno:number=3;
// if(weekno==1)
// {
//     console.log("sunday");
// }
// else if(weekno==2)
// {
//     console.log("monday");
// }
// else if(weekno==3)
// {
//     console.log("tuesday");
// }
// else if(weekno==4)
// {
//     console.log("Wednesday");
// }
// else if(weekno == 5)
// {
//     console.log("Thursday");
// }
// else if(weekno == 6)
// {
//     console.log("Friday");
// }
// else if(weekno == 7)
// {
//     console.log("Saturday");
// }
// else
// {
//     console.log("invalid");
// }
//using switch statement instead of using elseif
var weeknob = 8;
switch (weeknob) {
    case 1:
        console.log("sunday");
        break;
    case 2:
        console.log("monday");
        break;
    case 3:
        console.log("tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default: console.log("Week no is invalid");
}
