// simple function
function greeting(){
    document.writeln("Hello function" ,"<br>")
}
greeting()
// expression function
const person=function(){
   document.writeln("Hello i am function expression" ,"<br>")
}
person()

const multiplication=function(x,y){
    let result=x*y
    document.writeln("The value of multiplication" ," " ,result)
}
multiplication(3,4)
multiplication(37,82)
// arrow function

const add=(m,n)=>{
    let result=m+n;
    document.writeln("The value of arrow function is",result )
}
add(82,26)
add(765,354)

// return statement

function normalFunction(){
    return "Hello i am return statement"
}
let result=normalFunction()
console.log(result)