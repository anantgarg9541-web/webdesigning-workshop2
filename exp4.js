function calcResult() {
    let n = document.getElementById("subCount").value;
    let total = 0;

    for (let i = 1; i <= n; i++) {
        let m = parseInt(prompt("Enter marks for subject " + i));
        total += m;
    }

    let avg = total / n;
    let grade = "";

    if (avg >= 75) grade = "A";
    else if (avg >= 60) grade = "B";
    else if (avg >= 50) grade = "C";
    else grade = "Fail";

    let result = (avg >= 50) ? "PASS" : "FAIL";

    document.getElementById("output").innerHTML =
        "Total: " + total + "<br>" +
        "Average: " + avg.toFixed(2) + "<br>" +
        "Grade: " + grade + "<br>" +
        "Result: " + result;
}