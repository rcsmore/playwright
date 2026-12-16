function a () // function with name
{
    console.log("i am in function a")
}
a()

const b= function()      //annonymous function --> store in to variable
{
    console.log("i am in annonymous function ")
}
b()

const c= () =>    //arrow function--function keyword replace with symbol 
{
    console.log("i am in arrow function ")
}
c()


const d= 
function()      //annonymous function --> store in to variable
{
    console.log("i am in annonymous2 function ")
    return "i am in return annonymous2 function";
}

//let e = d()
//console.log(e)
console.log(d)
 
const add= function(i, j)      //annonymous function --> store in to variable
{
     return  i + j 
   
}
    //let sum = add(4,5)
   // console.log (sum)

    console.log (add(4,5))
   
   
   let sum1
function add1(i, j)      
{
    sum1=  i + j 
}
   //let addition=add(1,2)
   // console.log (addition)

    console.log (add(1,2))



function a ()      
{
    console.log("i am in annonymous2 function ")
    return "i am in return annonymous2 function";
}

a ();