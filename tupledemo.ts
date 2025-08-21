// var emoId:number=101;
// var empName:String="john"
// var empSal:number=50000;
//instead of writing this 
//we can write

//var employe=[101,"john",50000];

var employee:[number,string,number]=[101,"john",50000]
console.log(employee);

//accessing tuple

console.log(employee[0]);
console.log(employee[1]);
console.log(employee[2]);


//add element into tuple

var employee:[number,string, number]=[101, "john",50000];
employee.push(102,"sugam",60009);
console.log(employee);


//removing elements it willremove form end
// employee.pop();
// console.log("after removing"+employee);

//update elements in tuple

var student:[number ,string]=[101,"smith"];
student[1]="scott";
console.log(student);


//how to store multiple  Array in tuple
var myTuple:[number ,string][]=[[101,"smith"],[102,"scott"],[103,"mary"]];

console.log(myTuple[0])
console.log(myTuple[1]);
console.log(myTuple[2]);