// operators in js 

// a. arithmetic operators 
// +, -,*,/ 
// let a = 20;
// let b = 10;
// let result = a + b;
// let result2 = a - b;
// console.log("Addition : " + result)
// console.log("Substraction : " + result2)

// console.log(a + b)
// console.log(a - b)
// console.log(a / b)
// console.log(a * b)
// console.log(a % b)  //20%10 = 0

// b.logical operators 
// &&,||, !
// let age = 23;
// console.log(!(age > 18))  //!true=false
// console.log(age < 18 && age < 60)  //true && true =true
// console.log(age < 18 || age < 60)

// c.assignment operators 
// let a = 20;
// a = a + 20;
// a = a - 20;
// a += 10;
// console.log(a)

// d.comparison operators 
// let a = 10
// let b = "10";
// console.log(a == b)   //10==9 -> false
// console.log(a === b)

// console.log(a != b)  //10=="10" true 
// console.log(a !== b)

// e.ternary operator 
// let age = 12;
// let result = age > 18 ? "Adult" : "Child"
// console.log(result)

// loops 
// a.for while and do while loop  

// for loop 
// for (initialization; condition; increment / decrement) 

// for (i = 10; i >= 0; i--) {
//     console.log(i)      //i=10 9......0 ...-1 ma terminate huncha

// }

// output = 10 8 6 4..0 

// while loop 
// let i = 15;
// while (i < 5) {  //5<5 =>false 
//     console.log(i);
//     i++;
// }

// do while 
// let i = 20;
// do {
//     console.log(i);     //20
//     i++;                 //21
// } while (i < 6);   //terminate vayo 


// conditional statements
// if statement 
// if else
// if else if ..else
// nested if 
// switch  

// let age = 15;
// if (age > 18) {
//     console.log("Eligible to vote!")
// }
// else{
//     console.log("Not eligible to vote !!")
// }


// let marks = 65;
// if (marks >= 80) {
//     console.log("Distinction")

// }
// else if (marks >= 65 && marks < 80) {
//     console.log("First Division")

// }
// else if (marks > 45 && marks < 65) {
//     console.log("Second Division")

// }
// else {
//     console.log("Failed")
// }


// nested if condition 

// username,password  value=admin
let username = "admin";
let password = "admins"

if (username === "admin") {
    if (password==="admin") {
        console.log("Authorized")
    }
    else{
        console.log("unauthorized")
    }
}
else{
    console.log("user not found")
}
