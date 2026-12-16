// path is called as directory. 
// directory is also called as folder location
// cd means change in directory

/*
var x;          --> declaration
    x = 10      -->  //assign or initialize
    x = 20      -->  //reassign or reinitialize
var x = 30      -->  //redeclaration & reinitialize - logically wrong
*/

var a = 20              // var is keywords, a is variable and 20 is the value 
let name = "Testing"    // let is keywords, name is variable and 'Testing' is the variable value
const p = 100           // const is another keyword, p is variable and 100 is the value 



var x = 10 // global level
console.log("Global value of x is : " , x); // answer should be 10

{
    var  x= 21                        // local variable --> this latest is acting as a global variable 
    console.log("Local of x is : " , x); // answer should be 21
}

console.log("Final value of x is : " , x); // here global value of x should be printed i.e 10. but it returns 21

//ttemplate literals
const name1 = 'Alice';
const items = 3;
const price = 15;

// Traditional concatenation
console.log('Hello, ' + name + '. Total is \$' + (items * price) + '.');

// Using template literals
console.log(`Hello, ${name}. Total is $${items * price}.`); 
// Output: Hello, Alice. Total is \$45.
