// class person
// {
//     name:string;

//     constructor(name:string)
//     {
//         this.name=name;
//     }


// }
// class Employee extends person
// {
//  empno:number;
//  constructor(empno:number,name:string)
//  {
//   super(name);
//   this.empno=empno;
//  }

// displayData():void
// {
//     console.log(this.empno)
//     console.log(this.name);

//   }
// }
// var emp = new Employee(101,"sugam");
// emp.displayData();


//method overriding

class Bank
{
    rateofInterest:number=0;
    roi():number
    {
        return this.rateofInterest;
    }
}
class BankX extends Bank
{

     roi():number  //overiding
    {
        return 10.5;
    }

}
class BankY extends Bank
{
      roi():number  //overiding
    {
        return 12.5;
    }
}
var x =new BankX();
console.log(x.roi());  //10.5

var y= new BankY();

    console.log(y.roi());  //12.5

