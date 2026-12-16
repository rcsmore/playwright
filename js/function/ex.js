
// function greet2() 
// {
//     console.log('Hellooo');
    
// }

//  let result = greet2();

// console.log(result); //necessory when to get return the value
/*
Functions assignments questions



Calculate percentage (apply the percentage logic)

Check if a number is prime
Check palindrome
*/

//01 Check even or odd
console.log("-------------Check even or odd-------")
let num =13;
function evenodd()      // named function
{
    if (num%2===0)
    {
        console.log (num+" is a even number");
    }
    else
    {
        console.log(num+" is odd number")
    }
}
evenodd();


//Find the largest of two number
console.log("-------------Find the largest of two number-------")
let a=3
let b=10

let largernum = function() //Annonymous Function
{
    if(a>b)
    {
        console.log(a+ " is the larger number")
    }
    else
    {
        console.log (b+ ' is the lerger number')
    }

}
largernum();


console.log("-------------Calculate square-------")

let c = 2;
let squareof =0;
let square =()=>
    {
        squareof = c*c ;
        return squareof;

    } 
 //let calculatesquare = square();
 console.log("Square of "+c+" is : "+square())

 
console.log("------------Check positive, negative, or zero-------")
let d=-5;
let checknumber = function ()
{
    if (d===0)
    {
        console.log(d+ " Number is zero")
    }
    else if(d>0)
    {
        console.log(d+ " Number is positive")
    }
    else
    {
        console.log(d+ " Number is negative")
    }
} 
checknumber();


console.log("---------Find the largest of 3 numbers-------")
let n1 = 12;
let n2 = 11;
let n3 = 12;

 let largestnum = ()=>
 {
    if(n1>n2 & n1>n3)
    {
        console.log(n1 + " is the largest number")
    }
    else if(n2>n3 & n2>n1)
    {
        console.log(n2 + " is the largest number")
    }
    else if (n3>n2 & n3>n1)
    {
        console.log(n3 + " is the largest number")
    }
     else 
    {
        console.log(" please enter correct number")
    }
 }
  largestnum(); 


  
  console.log("---------Calculate factorial-------")
  let value = 5;
  let fact= 1;
  let factorial = ()=>
  {
    for (let i=1; i<=value; i++)
    {
        fact = fact * i;
    }
    return fact;
  }
    console.log  ("factorial of "+value+" is : "+factorial())



 console.log("---------Check if a number is prime-------")
    let m=27;

   
        if (m%m === 0 && m%1 ===0 && m%2 !==0)
        {
            console.log("number is prime");
        }
        else 
         {
            console.log("number is not prime");
         }
    
//          for (let o =1; o<=m; o++)

//    function prime ()
//     {
//         if (m%m === 0 && m%1 ===0)
//         {
//            return "number is prime";
//         }
//         else if (m%2===0)
//          {
//             return "number is not prime";
//          }
//     }
//     prime ()