
// when we have similar sets of data and we need to pick one from the list then we will go for switch case.
// break is used to stop the further execution, if we not use then switch consider that specific case is true
// default is similler to last else condition, if any of case is note matches then default will execute.


// Assignment
// 01 Take the range of marks for the above code 90+ , 70 - 90 ,50-70, 30-50, fail 
let marks=50;
switch (true)
{
case marks>=90:
    console.log(`Marks are ${marks}, Student grade is A`)
    break;

case marks>=70:
    console.log(`Marks are ${marks}, Student grade B`)
    break;

case marks>=50:
    console.log(`Marks are ${marks}, Student grade is C`)
    break;

case marks>=30:
    console.log(`Marks are ${marks}, Student grade is D`)
    break   
    
default :
    console.log(`Marks are ${marks}, Student is failed`)
}

console.log(`-----------------------------------------------------------`)


// 02 find the positive negative and zero number 
let num = 0
switch (num === true)
{
case num<0:        
    console.log(`${num} is negative integer`)
    break;

case num===0:
        console.log(`${num} is neutral integer`)
        break;

case num>0:
        console.log(`${num} is positive integer`)
        break;
default :
    console.log(`please insert correct number`)
}

console.log(`-----------------------------------------------------------`)


/* 02 Based on total shopping value, get the percentage discount- more than 10000, discount is 20 percent 
5000+ -10%, 2500+ -5% , 1000+ -2%, less than 1000 nothing 
*/

let shoppingValue=10000
switch (true)
{
    case shoppingValue>=10000:
        console.log(`discount applid by 20% on purchase above 10000`)
        break;

    case shoppingValue>=5000:
        console.log(`discount applid by 10% on purchase above 5000`)
        break;

    case shoppingValue>=2500:
        console.log(`discount applid by 5% on purchase above 2500`)
        break;

    case shoppingValue>=1001:
        console.log(`discount applid by 2% on purchase above 1001`)
        break;

    default:
        console.log(`discount is not applid for purchase below 1000`)
}

console.log(`-----------------------------------------------------------`)



/*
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
*/