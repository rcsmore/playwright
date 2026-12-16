// declaration keyword arrayName = [value1, value2, value3]
// let number  = [10,20,30,60,80, 'Testing', true]
// value of an array will be stored in the form of index
// index start from 0 1 2 3 4 5.....
// Length start from 1 2 3 4.....
// length - 1 = index
let array = [10,20,30,40,50,60,70, 'test',30,80, 'Learning']
console.log(array);

console.log(array.length)   // 11
console.log(array[0]);      // 10       -- by using array [] block   
console.log(array.at(0));   // 10       -- by using .at() method
console.log(array[10]);      // Learning
console.log(array[12]);     // undefined
console.log(array[-1]);     // undefined
console.log(array.at(-1));   // Learning    -- .at() method read the negative value from end of array

console.log(array.indexOf(30)); // 2
console.log(array.lastIndexOf(30)); // 8

console.log(array.reverse());   // ['Learning', 80, 30, 'test', 70, 60, 50, 40, 30, 20, 10] 
console.log(array.reverse());   // [10, 20, 30, 40, 50, 60, 70, 'test', 30, 80, 'Learning']
console.log(array.sort());      // [10, 20, 30, 30, 40, 50, 60, 70, 80, 'Learning', 'test']

array.push(90);             // Add value '90' at end
console.log(array);         // [10, 20, 30, 30, 40, 50, 60, 70, 80, 'Learning', 'test', 90]

array.pop();                // Removes '90' from end
console.log(array);         // [10, 20, 30, 30, 40, 50, 60, 70, 80, 'Learning', 'test']

array.unshift(5);           // add value '5' at start
console.log(array);         // [5, 10, 20, 30, 30, 40, 50, 60, 70, 80, 'Learning', 'test']

array.shift();              // Removes '5' from start
console.log(array);         // [10, 20, 30, 30, 40, 50, 60, 70, 80, 'Learning', 'test']

console.log(array.includes(50)); //true


array.splice(8);             // Removes everything from index 8 & onward (permenent change)
console.log(array)           // [ 10, 20, 30, 30, 40, 50, 60, 70 ]
                             //    0   1    2  3   4   5   6   7
console.log(array.length)    // 8     


array.splice(3, 2);         // from index 3 remove 2 index values
console.log(array);        //  [ 10, 20, 30, 50, 60, 70 ]


array.splice(3, 1, 40); // Go to index 3, delete 1 item, and insert 40
console.log(array);     //[ 10, 20, 30, 40, 60, 70 ]

array.splice(5, 0, 'rohit', 'more'); // Go to index 5, delete 0 item, and insert 'rohit', 'more'
console.log(array);   