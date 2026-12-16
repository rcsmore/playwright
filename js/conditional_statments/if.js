
/*
if - used to define condition 
() - parenthesis: used to define conditions or console statements
{} - Curly Braces / Curly Brackets : Used to define group blocks of code, define functions
[] - square bracket
else - used to define another conditions
*/


//01 Assignment on if and if else 



//01. Find the even and odd number using if-else
let number = 7
if (number % 2 == 0 )
{
    console.log (`${number} is divisible by 2 Hence it is EVEN Number.`)
}
else
{
    console.log (`${number} is Not divisible by 2 Hence it is ODD Number.`)
}
console.log ('*********************************')


//02. Check the greatest of two number
let num1 = 10
let num2 = 5
if (num1 > num2)
{
    console.log(`${num1} is greater then ${num2}.`)
}
else
{
    console.log(`${num2} is greater then ${num1}.`)
}
console.log ('*********************************')


//03. Check if the number is positive, negative 
let num3 = 5
if (num3 < 0 )
{
    console.log(`${num3} is negative intiger.`)
}
else
{
    console.log(`${num3} is possitive intiger.`)
}
console.log ('*********************************')


//04. Find the logic for basic ATM withdraw (check if the withdrawl amount is less than total amount and print the sucees withdrawl)

let total_Balance = 5000; 
let withdrawalAmount = 7000;
let availeble_Balance = total_Balance-withdrawalAmount

if (withdrawalAmount <= total_Balance) 
{
    console.log(`You withdrew ${withdrawalAmount}Rs, Your available_Balance is: ${availeble_Balance}Rs.`);
} 
else 
{
    console.log("Transaction failed: Insufficient funds.");
}
 
console.log ('*********************************')

//05. Check if the person is eligible for driving license and also check the voting right
let Age=17;
if (Age<18)
{
    console.log(`Your Age is below 18, You are NOT eligible for Driving & Voting.`)
}
else
{
    console.log(`Your Age is ${Age}, You are eligible for driving license & you have voting rights.`)
}


