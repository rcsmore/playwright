// class Person {
    
// constructor(name,email,job)
// {
//     this.name = name
//     this.email = email
//     this.job = job
// }
//     checkname ()
//     {
//         console.log(this.name)
//     }
    
//     checkemail()
//     {
//         console.log(this.email)
//     }

//     checkjob()
//     {
//         console.log(this.job)
//     }
// }

// let persondetail = new Person('Shree','Admin@123','Yes')
// persondetail.checkname()
// persondetail.checkemail()
// persondetail.checkjob()

class person1
{
    constructor(name1, id, location)
    {
        this.name2 = name1 
        this.id2 =id
        this.location2 = location
    }
        checkPersonName()
        {
            console.log(this.name2)
        }
         checkPersonId()
        {
            console.log(this.id2)
        }
        checkPersonlocation()
        {
            console.log(this.location2)
        }
        
}
 let personinfo = new person1("rohit", "01", "pune") // object name should be same as class name
 personinfo.checkPersonName()
 personinfo.checkPersonId()
 personinfo.checkPersonlocation()