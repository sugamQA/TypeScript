
//operators arthematic
var x=10;
var y= 20;

console.log(x+y);  //30
console.log(y-x);  //10
console.log(x*y);
console.log(x/y);  //ques val 0.5
console.log(x%y);    //remainder 10
console.log(5**2);


//x=x+1
x++;  //post incement operator
//++x; //pre increment operator
console.log(x);


//y=y-1;
y--;
console.log(y);



//assignment operator**********888

var x = 100;
var y= 50;

//x=x+y
x+=y;
console.log(x);  //150
console.log(x*=y);  //(x=x*y)
console.log(x/=y);  //(x=x/y)
console.log(x%=y);  //(x=x%y)



//Comparison Operators *********************88

var x = 10;
var y= 20;
var bool:boolean=true;
if(x==y){
    console.log(bool);
}else
{
    console.log("false")
}

console.log(x>y);    //false

console.log(x<y);   //true


console.log(x>=y); //false

console.log(x<=y);   //true
console.log(x>y);    //false


console.log(x!=y);  //true


//ternary operators //check some conditions

console.log(x>y?x:y);  //20 in this condition false return y value

console.log(x<y?x:y);  //10

console.log(x==y?x:y);



//logical operators
//both  must true 
var c:boolean=true;
var d:boolean=false;
console.log(c && d);  //false


//one of them should be true 
console.log(c || d);  //true

//not 

console.log(!c);  //false

console.log(!d);  //true

