
function checkAge() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let result = document.getElementById("result");

    age = Number(age);

    if (name.trim() === "" || age === 0 || age < 0 || !Number.isInteger(age) || document.getElementById("age").value === "") {

        result.innerHTML = "Please enter valid details!";
        result.style.color = "orange";

    }

    else if (age >= 18) {

        result.innerHTML = "Congratulations " + name +
        "! You are eligible for university admission.";

        result.style.color = "green";

    }

    else {

        result.innerHTML = "Sorry " + name +
        "! You are not eligible for university admission. Minimum age is 18.";

        result.style.color = "red";

    }
}
