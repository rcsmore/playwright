try 
{
    let num = 10;
    console.log(num.toUpperCase());
    console.log("i am in try");
}
catch (e) 
{
    console.log("exception message : " + e.message);
    console.log("exception type : " + e.name);
    
}
finally {
    console.log("I am in finally block");
}