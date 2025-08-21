//while loop
//syntax   while(condition)
//             {   
//                  statements
//              }  


//step 1 :initialization /start >>condition /stop >>increment/decement by what

var i:number=1;
while(i<=10)
{
   console.log(i); 
   i++;
}


//printing even number 2,4,6,8,10

var i:number=2;
while(i<=10)
{
   console.log(i); 
   i+=2;
}

//printing value in decrement order

var i:number=10;
while(i>0)
{
    console.log(i)
    i--;
}


// do while loop
//printing 1....10;

var i:number = 1;
do
{
    console.log(i)
    i++;
}
while(i<=10)



    // using for loop

//printing 1.....10

for(var i:number =1; i<=10;i++)
{
    console.log(i)
}


//printing value for loop 10,9,8,....1

for(var i:number=10;i>0;i--)
{
    console.log(i)
}

//2 4,6,8,10

for(var i:number=2;i<=10;i+=2){
    console.log(i);
}
    


//jumping statement with loops
for(var i:number=1;i<=10;i++){
    if(i==5){
        break;
    }
    console.log(i);
}

for(var i:number=1;i<=10;i++){
    if(i==5){
        continue;
    }
    console.log(i);
}