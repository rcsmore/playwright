
// let ar = [10,20,30,40,50,60]
// let sum = 0;
// for (let i of ar)
// {
//     sum = sum + i
    
// }
// console.log(sum)

class calc
{
    constructor ( num1, num2)
    {
       this.num1 = num1;
       this.num2 = num2;
    }

    checklarger()
    {
        if (this.num1>this.num2)
        {
            console.log(this.num1+ "is the largest value ")
        }
        else
        {
             console.log(this.num2+ "is the largest value ")
        }
    }
}
   let findlargerValue= new calc(10,30);
   findlargerValue.checklarger()