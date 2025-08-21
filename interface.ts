interface Iemployee{
    empName:string;
    empID:number;
    empSal:number;
    dispData:() =>void
}
var emp:Iemployee=
{
    empName:"john",
    empID:101,
    empSal:50000,
    dispData():void{
        console.log(this.empName+"  "+this.empSal+" "+this.empID);
    }
}
console.log(emp.empName);
console.log(emp.empID);
console.log(emp.empSal);

emp.dispData();
