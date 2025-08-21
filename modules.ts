export var xp :string="Welcome";

export function myfun():void{
console.log("this is my function");
}

//class

 export class myclass{
 a:number;
 b:number;
 constructor(a:number , b:number){

    this.a=a;
    this.b=b;
 }
     add=()=>
     {
        return(this.a+this.b)
     }
    

}

