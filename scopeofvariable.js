// var localvar= 1000;   //global variable
function someFn() {
    if (true) {
        var localvar = 100;
        console.log(localvar);
    }
    console.log(localvar);
}
console.log(localvar);      //error

console.log(localvar);     //ok global


//let   works only block
function someFn() {
    if (true) {
        var localvar = 100;
        console.log(localvar); //ok
    }
    console.log(localvar);  //error
}
console.log(localvar);      //error
