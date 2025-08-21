//string

//charAt(index)  //extracting value form string
var mystring:string = "welcome to Typescript";
//
console.log(mystring.charAt(0))  //w
console.log(mystring.charAt(1))  //e



//concat
var str1="sugam"
var str2="chhetri"
console.log(str1.concat(str2))
console.log(str1.concat(str2))


//replace()

var str ="Typescript Programming"
console.log(str.replace("i","g"));//replace i with g 
  console.log (str.replace("Type","java"));


  //split Function

  var fruit = "Apple Banana Orange";
  console.log(fruit.split(" "));  //all
  console.log(fruit.split(" ",2)); //app bana
  console.log(fruit.split(" ",1)); //apple


  //substring()

  var stn = "Welcome"
  console.log(stn.substring(3,6));  //com

  //to UpperCase()  && LowerCase()

  str="Typescript Programming";
  console.log(str.toLowerCase());
  console.log(str.toUpperCase());

  var  ssl = "    Welcome     ";
  console.log(ssl.trim());
  console.log(ssl.trimRight());
  console.log(ssl.trimLeft());