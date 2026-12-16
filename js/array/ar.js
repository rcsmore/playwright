let ar = [10,20,30,40,50,60,70,80,90]
console.log(ar[0])
ar.push(100)
console.log(ar)
ar.pop()
console.log(ar)
ar.unshift(0)
console.log(ar)
ar.shift()
console.log(ar)
console.log(ar.indexOf(30))
console.log(ar.lastIndexOf(90))
ar.splice(0,1)
console.log(ar)
ar.splice(0,1, 10) //goto index 0 delet 1 and add 10
console.log(ar)
ar.splice(1,0, 20)//goto index 1 delet 0 and add 20
console.log(ar)
