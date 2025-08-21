//approach 1 initiliza variables using object variable
// 

//Approach 2 initilize varibales using method


// class Employee
// {
//   eid:number;
//   ename:string;
//   deptno:number;

//   setData(id:number,name:string,dno:number):void
//   {
//     this.eid=id
//     this.ename=name;
//     this.deptno=dno;

//   }
//   display():void
//   {
//     console.log(this.eid);
//     console.log(this.ename);
//     console.log(this.deptno);

//  }
// }

// var emp =new Employee();   //object creation
// emp.setData(101,"john",10);
// emp.display();

//using cconstructor

class Employee
{
    displayData() {
        throw new Error("Method not implemented.");
    }
    DisplayData() {
        throw new Error("Method not implemented.");
    }
  eid:number;
  ename:string;
  deptno:number;
   constructor(id:number,name:string,dno:number)
   {
     this.eid=id
    this.ename=name;
    this.deptno=dno;


   }
  setData(id:number,name:string,dno:number):void
  {
    this.eid=id
    this.ename=name;
    this.deptno=dno;

  }
  display():void
  {
    console.log(this.eid);
    console.log(this.ename);
    console.log(this.deptno);

 }
}

var emp =new Employee(101,"john",10);   //object creation
emp.display();


