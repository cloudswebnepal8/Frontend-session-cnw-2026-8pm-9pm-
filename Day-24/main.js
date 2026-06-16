const empdatas = [
    {
        name: "ajay",
        position: "full stack",
        salary: 100000
    }, {
        name: "ajaya",
        position: "full stack trainer",
        salary: 100000
    }, {
        name: "ajayaaa",
        position: "full stack",
        salary: 100000
    }, {
        name: "ajay",
        position: "full stack",
        salary: 100000
    }, {
        name: "ajay",
        position: "full stack",
        salary: 100000
    }, {
        name: "ajay",
        position: "full stack",
        salary: 100000
    }, {
        name: "ajay",
        position: "full stack",
        salary: 100000
    }, {
        name: "ajay",
        position: "full stack",
        salary: 100000
    },

]


// console.log(empdatas[0].name)
// console.log(empdatas[1].position)
// console.log(empdatas[0].salary)

function showInfo() {
    let employeedatas = document.getElementById("emp-info");


    employeedatas.innerHTML = empdatas.map(function (employees) {

        return employees.name + employees.position + employees.salary

    })
}

showInfo()