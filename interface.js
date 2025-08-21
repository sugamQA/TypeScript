var emp = {
    empName: "john",
    empID: 101,
    empSal: 50000,
    dispData: function () {
        console.log(this.empName + "  " + this.empSal + " " + this.empID);
    }
};
console.log(emp.empName);
console.log(emp.empID);
console.log(emp.empSal);
emp.dispData();
