for (let i=1; i<=5; i++)
{
    let pattern = "";
    for (j=1; j<=i; j++)
    {
        pattern= pattern +"* "
    }
    console.log(pattern)
}

/* Assignment:: 
1. Write the logic to print the reverse right angle triangle using *
    * * * * *
    * * * *
    * * * 
    * *
    * 
*/
console.log("-----print the reverse right angle triangle using nested For---------")

for (let i=5; i>=1; i--)
{
    let pattern = "";

    for (j=1; j<=i; j++)
    {
        pattern= pattern +"* "//*
        
    }
   
    console.log(pattern)

}
console.log("-----Square pattern---------")
/*
    * * * *
    * * * *
    * * * *
    * * * *
*/
for (i=1; i<=4; i++)
{
    let pattern1 = "";
    for (j=1; j<=4; j++)
    {
        pattern1= pattern1 +"* "//*
    }
    console.log(pattern1)
}



console.log("-----Square pattern in form of 1---------")
/*
3. For number value 
    1 1 1 1
    1 1 1 1
    1 1 1 1
    1 1 1 1
*/
for (i=1; i<=4; i++)
{
    let pattern1 = "";
    for (j=1; j<=4; j++)
    {
        pattern1= pattern1 +"1 "//*
    }
    console.log(pattern1)
}


//4. Google the different nested for loop examples and go through the code logic. 
//5. Use any ai and get all the nested loop examples and understand the logic.