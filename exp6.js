let size = 20;
let visible = true;

function changeText() {
    let t = document.getElementById("text").value;
    document.getElementById("head").innerText = t;
}

function changeBg() {
    document.body.style.background = 
        "#" + Math.floor(Math.random()*16777215).toString(16);
}

function increaseSize() {
    size += 2;
    document.getElementById("head").style.fontSize = size + "px";
}

function togglePara() {
    visible = !visible;
    document.getElementById("para").style.display = visible ? "block" : "none";
}

function resetAll() {
    location.reload();
}