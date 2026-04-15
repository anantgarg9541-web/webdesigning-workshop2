let emp = [];

function addEmp() {
    let e = {
        name: document.getElementById("name").value,
        id: document.getElementById("id").value,
        salary: parseInt(document.getElementById("salary").value),
        dept: document.getElementById("dept").value
    };

    emp.push(e);
    alert("Employee Added");
}

function showAll() {
    let out = "";
    emp.forEach(function(e) {
        out += e.name + " | " + e.salary + " | " + e.dept + "<br>";
    });
    document.getElementById("result").innerHTML = out;
}

function highSalary() {
    let res = emp.filter(e => e.salary > 50000);
    document.getElementById("result").innerHTML = JSON.stringify(res);
}

function totalSal() {
    let t = 0;
    emp.forEach(e => t += e.salary);
    document.getElementById("result").innerHTML = "Total: " + t;
}

function avgSal() {
    let t = 0;
    emp.forEach(e => t += e.salary);
    document.getElementById("result").innerHTML = "Average: " + (t / emp.length);
}

function countDept() {
    let d = prompt("Enter Dept");
    let c = emp.filter(e => e.dept === d).length;
    document.getElementById("result").innerHTML = "Count: " + c;
}