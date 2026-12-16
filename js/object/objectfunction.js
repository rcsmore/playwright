
// declaring the function inside an object::
// function can also be declared inside the object using key and value
// when a function stored inside the class/object it is called as method
// when function is present inside an object it will be called using objectName
// objectName.functionName()

console.log("----------Function Inside Objet-----------");
let student = { 
    name    : "Amit", //comma is importent
    age     : 20, 
    course  : "JavaScript",
    personinfo: function () //function declared inside the object is called as methods
    {
        console.log("i am inside the method")
        console.log(student.age)    //playwright not recomended 
        console.log(this.age)       //playwright recomended 
        console.log("i am inside the function")
    }
    };

    console.log(student); //it will show the properties of object only, not about function
                            
    student.personinfo(); //function always called with () paranthesys


    
console.log("----------Object Inside Objet-----------");

 const user = {
  id: 101,
  name: "Alex",
  address: {
    street: "123 Main St",
    city: "Mumbai",
    zipCode: 400001
  }
};
    console.log(user);
   // console.log(user.address);
    console.log(user.address.city);