interface I1
{
    a:number;
    b:number;
    sum():number
}
interface I2 extends I1
{
    x:number;
    y:number;
    sum():number;
}

class C1 implements I2 {
    add(): any {
        throw new Error("Method not implemented.");
    }
  a: number;
  b: number;
  x: number;
  y: number;

  sum(): number {
      return this.a+this.b
  }

 sub():number{
    return (this.x-this.y)
 }


}

var c= new C1();
c.a=100;
c.b=200;
c.x=3000;
c.y=2000;

console.log(c.sum());
console.log(c.sub());