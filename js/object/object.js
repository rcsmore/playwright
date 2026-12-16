/*
1. create an object access the properties of an object using different methods
2. information stored in key and value pair 
    2. Create object using new keywords
    3. update an object value 
    4. Delete the object value 
    5. create nested object and function inside the object
*/


let student = { 
    name    : "Amit", 
    age     : 20, 
    course  : "JavaScript", 
    student1:{
        
    }
    }; 

console.log(student);
console.log(student.name); 
console.log(student["age"]);

let person = new Object();
person.name = 'rohit';
person.age = 30;
person.contact = 9876543210;
console.log(person)

person.address = 'kolhapur'
console.log(person)

person.age = 31;
console.log(person)
