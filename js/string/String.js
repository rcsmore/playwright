/*
1. String is a datatypes, declared inside the quote
2. String is declared in three ways
    single quote    'Test'
    double quote    "Test"
    backtick        `Test`
3. string save the characters at index value which start from 0 1 2 3..
*/

let str= " ababc "
let str1 = "Hiiii rohit"
let str2 = "Hii my name is rohit more from india"

console.log(str)                     // ababc 
console.log(str.charAt('1'))         // a
console.log(str.indexOf('a'))        // 1
console.log(str.replace('ab', 'xy'))   // xydbc
console.log(str1.replace('rohit', 'vikas'))   // Hiii vikas
console.log(str.toUpperCase())       // ABABC 
console.log(str.toLowerCase())       // ababc 
console.log(str.concat(str, str1))   // ababc ababc Hiiii rohit
console.log(str.trim())              //ababc --> remove the space from both the end
console.log(str.split(""))           // [ ' ', 'a', 'b', 'a', 'b', 'c', ' ']
console.log(str.slice(1, 4))        // aba  --> display string from 1 to 4 only

// find index of second 'm' character from senetnse "Hii my name is rohit more from india"
let firstm= str2.indexOf('m')
console.log(firstm)                              //4
console.log(str2.indexOf('m', firstm+2))        // 9
console.log(str) 