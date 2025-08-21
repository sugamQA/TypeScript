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
var Employee = /** @class */ (function () {
    function Employee(id, name, dno) {
        this.eid = id;
        this.ename = name;
        this.deptno = dno;
    }
    Employee.prototype.DisplayData = function () {
        throw new Error("Method not implemented.");
    };
    Employee.prototype.setData = function (id, name, dno) {
        this.eid = id;
        this.ename = name;
        this.deptno = dno;
    };
    Employee.prototype.display = function () {
        console.log(this.eid);
        console.log(this.ename);
        console.log(this.deptno);
    };
    return Employee;
}());
var emp = new Employee(101, "john", 10); //object creation
emp.display();
