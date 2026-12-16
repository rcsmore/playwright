
// in if-else ladder, any of condition is true then remaining conditions will not checked by compiler (skiped) 


// Assignments


// 01 Take the range of marks for the above code 90+ , 70 - 90 ,50-70, 30-50, fail 
let marks=50;
if (marks>=90)
{
    console.log(`Student grade is A`)
}
else if(marks>=70)
{
    console.log(`Student grade B`)
}
else if (marks>=50)
{
    console.log(`Student grade is C`)
}
else if (marks>=30)
{
    console.log(`Student grade is D`)
}
else 
{
    console.log(`Student is faild`)
}

console.log(`-----find the positive negative and zero number----`)

// 02 find the positive negative and zero number 
let num = 0
if(num<0)
{
        console.log(`${num} is negative integer`)
}
else if(num===0)
{
        console.log(`${num} is neutral integer`)
}
else if (num>0)
{
        console.log(`${num} is positive integer`)
}

console.log(`-----------get the percentage discount----------`)

/*02 Based on total shopping value, get the percentage discount- more than 10000, discount is 20 percent 
5000+ -10%, 2500+ -5% , 1000+ -2%, less than 1000 nothing 
*/

let shoppingValue=1500
if(shoppingValue>=10000)
{
    console.log(`discount applid by 20% on purchase above 10000`)
}
else if(shoppingValue>=5000)
{
    console.log(`discount applid by 10% on purchase above 5000`)
}
else if(shoppingValue>=2500)
{
    console.log(`discount applid by 5% on purchase above 2500`)
}
else if(shoppingValue>=1000)
{
    console.log(`discount applid by 2% on purchase above 1000`)
}

console.log(`-------------find largest of three number------------`)

// find largest of three number
let num1 = 5
let num2 = 5
let num3 = 1

if (num1>=num2 && num1>=num3)
{
    console.log(`${num1} is largest value`)
}
else if (num2>=num1 && num2>=num3)
{
    console.log(`${num2} is largest value`)
}
else if (num3>=num1 && num3>=num2)
{
    console.log(`${num3} is largest value`)
}
