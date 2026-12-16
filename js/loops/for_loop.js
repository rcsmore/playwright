//when we require to run same block of code again and again then loop will is get used
//'for' loop run till mensioned conditions get true in result or until the condition becomes false.
//It contains three parts: initialization, condition, and iteration.
// i=1(initialization); i<=5(condition); i++(iteration)


//For Loop Assignment Questions:
//1. Write the program to print numbers from 1 to 10 and 10 to 1

console.log('-------Print 1 to 10 numbers---------')

for (let i=1; i<=10; i++)
{
    console.log(i)
}


console.log('-------Print 1 to 10 numbers in reverse order---------')

for (let j=10; j>=1; j--)
{
    console.log(j)
}

//2
console.log("------- print numbers from 5 to 50 with a gap of 5 ---------")

for (let k=5; k<=50; k+=5)
{
    console.log(k)
}

//3
console.log("------- Print the multiplication table of 5 ---------")

for (let k=1; k<=10; k++)
{
    console.log(5*k)
}

//4
console.log("------- Print the sum of number from 1 to 5 ---------")

let sum=null;
for (let a=1; a<=5; a++)
{
   sum = sum + a;
    console.log(sum)
}
console.log(`Final value of sum of 1 to 5 is ${sum}`)


//5
console.log("------- Find the factorial of 5! ---------")

let factorial = 1
for (let b=1; b<=5; b++)
{
    factorial = b * factorial
    console.log(factorial)
}
console.log(`Final value of factorial of 5 is ${factorial}`)


//6
console.log("------- Find all even and odd number between 1-30 ---------")

//let even = 1;
//let odd = 1;

for (let c=1; c<=30; c++)
{
    if (c%2 === 0) 
    {
            console.log (`${c} is even number`)
    }
    else
    {
       // odd = odd + c
        console.log (`${c} is odd number`)
    }

}