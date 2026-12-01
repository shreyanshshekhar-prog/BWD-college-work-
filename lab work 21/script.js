
// 1. Change Message
function changeMessage() {
    document.getElementById("message").innerHTML =
    "Welcome! JavaScript is Working Successfully.";
}

// 2. Change Title Color
function changeColor() {
    let title = document.getElementById("title");

    if (title.style.color === "red") {
        title.style.color = "blue";
    } else {
        title.style.color = "red";
    }
}

// 3. Display Current Date and Time
function showDate() {
    let currentDate = new Date();

    document.getElementById("date").innerHTML =
    currentDate.toLocaleString();
}

// 4. Addition of Two Numbers
function addNumbers() {
    let n1 = Number(document.getElementById("num1").value);
    let n2 = Number(document.getElementById("num2").value);

    let total = n1 + n2;

    document.getElementById("sum").innerHTML =
    "Sum = " + total;
}

// 5. Change Box Background Color
function changeBackground() {
    let box = document.getElementById("box");

    if (box.style.backgroundColor === "green") {
        box.style.backgroundColor = "orange";
    } else {
        box.style.backgroundColor = "green";
    }
}
