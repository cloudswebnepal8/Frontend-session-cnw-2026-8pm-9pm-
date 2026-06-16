// DOM  
// selection methods 
// a. getElementById

// let headinginfo=document.getElementById("heading");

// let headinginfo=document.getElementsByClassName("heading");

// console.log(headinginfo[0])
// headinginfo.innerText="Hello world !"

// headinginfo[0].innerHTML="Hello world 
// 


// function sayHello() {
//     alert("Hello , there !");
//     console.log("Welcome to our coding class .")
// }


// addEventListener 


// let btninfo = document.getElementById("btn");
// btninfo.addEventListener("mouseout", function () {
//     alert("Hello , everyone !! ")
// })


let inputinfo = document.getElementById("input");
inputinfo.addEventListener("keydown", function (event) {
    // alert("Hello , everyone !! ")
    // console.log("key down event !!")
    console.log(event)
})



